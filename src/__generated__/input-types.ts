// Generated from the GraphQL schema; do not edit.
export type InputType = { kind: string; description?: string; fields?: { name: string; type: string; required: boolean; description?: string; defaultValue?: unknown }[]; values?: { name: string; description?: string }[] };
export const inputTypes: Record<string, InputType> = {
  "AdSetCondition": {
    "kind": "input",
    "description": "A condition to be used against `AdSet` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      }
    ]
  },
  "AdSetFilter": {
    "kind": "input",
    "description": "A filter to be used against `AdSet` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "stillIsInAdSetsByAdSetId",
        "type": "AdSetToManyStillIsInAdSetFilter",
        "required": false,
        "description": "Filter by the object’s `stillIsInAdSetsByAdSetId` relation."
      },
      {
        "name": "stillIsInAdSetsByAdSetIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `stillIsInAdSetsByAdSetId` exist."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "and",
        "type": "[AdSetFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[AdSetFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "AdSetFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "AdSetsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `AdSet`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      }
    ]
  },
  "AdSetToManyStillIsInAdSetFilter": {
    "kind": "input",
    "description": "A filter to be used against many `StillIsInAdSet` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "Every related `StillIsInAdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "Some related `StillIsInAdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "No related `StillIsInAdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "AppsV1DeploymentSpecStrategyType": {
    "kind": "enum",
    "description": "Type of deployment. Can be \"Recreate\" or \"RollingUpdate\". Default is RollingUpdate.\n\nPossible enum values:\n - `\"Recreate\"` Kill all existing pods before creating new ones.\n - `\"RollingUpdate\"` Replace the old ReplicaSets by new one using rolling update i.e gradually scale down the old ReplicaSets and scale up the new one.",
    "values": [
      {
        "name": "Recreate"
      },
      {
        "name": "RollingUpdate"
      }
    ]
  },
  "ArtifactAliasInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ArtifactAliasSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ArtifactAliasStatusInput",
        "required": false
      }
    ]
  },
  "ArtifactInfoInput": {
    "kind": "input",
    "description": "An input for mutations affecting `ArtifactInfo`",
    "fields": [
      {
        "name": "artifactId",
        "type": "String!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "String!",
        "required": true
      },
      {
        "name": "force4By5",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "playerMaxWidth",
        "type": "String",
        "required": false
      }
    ]
  },
  "ArtifactInfoPatch": {
    "kind": "input",
    "description": "Represents an update to a `ArtifactInfo`. Fields that are set will be updated.",
    "fields": [
      {
        "name": "artifactId",
        "type": "String",
        "required": false
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false
      },
      {
        "name": "force4By5",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "playerMaxWidth",
        "type": "String",
        "required": false
      }
    ]
  },
  "ArtifactInfosOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `ArtifactInfo`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ARTIFACT_ID_ASC"
      },
      {
        "name": "ARTIFACT_ID_DESC"
      },
      {
        "name": "NAMESPACE_ASC"
      },
      {
        "name": "NAMESPACE_DESC"
      },
      {
        "name": "FORCE_4_BY_5_ASC"
      },
      {
        "name": "FORCE_4_BY_5_DESC"
      },
      {
        "name": "PLAYER_MAX_WIDTH_ASC"
      },
      {
        "name": "PLAYER_MAX_WIDTH_DESC"
      }
    ]
  },
  "ArtifactPublicationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ArtifactPublicationSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ArtifactPublicationStatusInput",
        "required": false
      }
    ]
  },
  "ArtifactRouteInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ArtifactRouteSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ArtifactRouteStatusInput",
        "required": false
      }
    ]
  },
  "AssociatedCampaignCondition": {
    "kind": "input",
    "description": "A condition to be used against `AssociatedCampaign` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "visits",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `visits` field."
      },
      {
        "name": "spent",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `spent` field."
      },
      {
        "name": "cost",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `cost` field."
      }
    ]
  },
  "AssociatedCampaignFilter": {
    "kind": "input",
    "description": "A filter to be used against `AssociatedCampaign` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "visits",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `visits` field."
      },
      {
        "name": "spent",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `spent` field."
      },
      {
        "name": "cost",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `cost` field."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "and",
        "type": "[AssociatedCampaignFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[AssociatedCampaignFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "AssociatedCampaignFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "AssociatedCampaignsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `AssociatedCampaign`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "VISITS_ASC"
      },
      {
        "name": "VISITS_DESC"
      },
      {
        "name": "SPENT_ASC"
      },
      {
        "name": "SPENT_DESC"
      },
      {
        "name": "COST_ASC"
      },
      {
        "name": "COST_DESC"
      }
    ]
  },
  "AuthenticationV1SelfSubjectReviewInput": {
    "kind": "input",
    "description": "SelfSubjectReview contains the user information that the kube-apiserver has about the user making this request. When using impersonation, users will receive the user info of the user being impersonated.  If impersonation or request header authentication is used, any extra keys will have their case ignored and returned as lowercase.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "status",
        "type": "AuthenticationV1SelfSubjectReviewStatusInput",
        "required": false
      }
    ]
  },
  "AuthenticationV1SelfSubjectReviewStatusInput": {
    "kind": "input",
    "description": "SelfSubjectReviewStatus is filled by the kube-apiserver and sent back to a user.",
    "fields": [
      {
        "name": "userInfo",
        "type": "AuthenticationV1UserInfoInput",
        "required": false
      }
    ]
  },
  "AuthenticationV1UserInfoInput": {
    "kind": "input",
    "description": "UserInfo holds the information about the user needed to implement the user.Info interface.",
    "fields": [
      {
        "name": "extra",
        "type": "JSON",
        "required": false,
        "description": "extra is any additional information provided by the authenticator."
      },
      {
        "name": "groups",
        "type": "[String]",
        "required": false,
        "description": "groups is the names of groups this user is a part of."
      },
      {
        "name": "uid",
        "type": "String",
        "required": false,
        "description": "uid is a unique value that identifies this user across time. If this user is deleted and another user by the same name is added, they will have different UIDs."
      },
      {
        "name": "username",
        "type": "String",
        "required": false,
        "description": "username is the name that uniquely identifies this user among all active users."
      }
    ]
  },
  "AuthorizationV1FieldSelectorAttributesInput": {
    "kind": "input",
    "description": "FieldSelectorAttributes indicates a field limited access. Webhook authors are encouraged to * ensure rawSelector and requirements are not both set * consider the requirements field if set * not try to parse or consider the rawSelector field if set. This is to avoid another CVE-2022-2880 (i.e. getting different systems to agree on how exactly to parse a query is not something we want), see https://www.oxeye.io/resources/golang-parameter-smuggling-attack for more details. For the *SubjectAccessReview endpoints of the kube-apiserver: * If rawSelector is empty and requirements are empty, the request is not limited. * If rawSelector is present and requirements are empty, the rawSelector will be parsed and limited if the parsing succeeds. * If rawSelector is empty and requirements are present, the requirements should be honored * If rawSelector is present and requirements are present, the request is invalid.",
    "fields": [
      {
        "name": "rawSelector",
        "type": "String",
        "required": false,
        "description": "rawSelector is the serialization of a field selector that would be included in a query parameter. Webhook implementations are encouraged to ignore rawSelector. The kube-apiserver's *SubjectAccessReview will parse the rawSelector as long as the requirements are not present."
      },
      {
        "name": "requirements",
        "type": "[machineryPkgApisMetaV1FieldSelectorRequirementInput]",
        "required": false,
        "description": "requirements is the parsed interpretation of a field selector. All requirements must be met for a resource instance to match the selector. Webhook implementations should handle requirements, but how to handle them is up to the webhook. Since requirements can only limit the request, it is safe to authorize as unlimited request if the requirements are not understood."
      }
    ]
  },
  "AuthorizationV1LabelSelectorAttributesInput": {
    "kind": "input",
    "description": "LabelSelectorAttributes indicates a label limited access. Webhook authors are encouraged to * ensure rawSelector and requirements are not both set * consider the requirements field if set * not try to parse or consider the rawSelector field if set. This is to avoid another CVE-2022-2880 (i.e. getting different systems to agree on how exactly to parse a query is not something we want), see https://www.oxeye.io/resources/golang-parameter-smuggling-attack for more details. For the *SubjectAccessReview endpoints of the kube-apiserver: * If rawSelector is empty and requirements are empty, the request is not limited. * If rawSelector is present and requirements are empty, the rawSelector will be parsed and limited if the parsing succeeds. * If rawSelector is empty and requirements are present, the requirements should be honored * If rawSelector is present and requirements are present, the request is invalid.",
    "fields": [
      {
        "name": "rawSelector",
        "type": "String",
        "required": false,
        "description": "rawSelector is the serialization of a field selector that would be included in a query parameter. Webhook implementations are encouraged to ignore rawSelector. The kube-apiserver's *SubjectAccessReview will parse the rawSelector as long as the requirements are not present."
      },
      {
        "name": "requirements",
        "type": "[machineryPkgApisMetaV1LabelSelectorRequirementInput]",
        "required": false,
        "description": "requirements is the parsed interpretation of a label selector. All requirements must be met for a resource instance to match the selector. Webhook implementations should handle requirements, but how to handle them is up to the webhook. Since requirements can only limit the request, it is safe to authorize as unlimited request if the requirements are not understood."
      }
    ]
  },
  "AuthorizationV1NonResourceAttributesInput": {
    "kind": "input",
    "description": "NonResourceAttributes includes the authorization attributes available for non-resource requests to the Authorizer interface",
    "fields": [
      {
        "name": "path",
        "type": "String",
        "required": false,
        "description": "path is the URL path of the request"
      },
      {
        "name": "verb",
        "type": "String",
        "required": false,
        "description": "verb is the standard HTTP verb"
      }
    ]
  },
  "AuthorizationV1ResourceAttributesInput": {
    "kind": "input",
    "description": "ResourceAttributes includes the authorization attributes available for resource requests to the Authorizer interface",
    "fields": [
      {
        "name": "fieldSelector",
        "type": "AuthorizationV1FieldSelectorAttributesInput",
        "required": false
      },
      {
        "name": "group",
        "type": "String",
        "required": false,
        "description": "group is the API Group of the Resource.  \"*\" means all."
      },
      {
        "name": "labelSelector",
        "type": "AuthorizationV1LabelSelectorAttributesInput",
        "required": false
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "name is the name of the resource being requested for a \"get\" or deleted for a \"delete\". \"\" (empty) means all."
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false,
        "description": "namespace is the namespace of the action being requested.  Currently, there is no distinction between no namespace and all namespaces \"\" (empty) is defaulted for LocalSubjectAccessReviews \"\" (empty) is empty for cluster-scoped resources \"\" (empty) means \"all\" for namespace scoped resources from a SubjectAccessReview or SelfSubjectAccessReview"
      },
      {
        "name": "resource",
        "type": "String",
        "required": false,
        "description": "resource is one of the existing resource types.  \"*\" means all."
      },
      {
        "name": "subresource",
        "type": "String",
        "required": false,
        "description": "subresource is one of the existing resource types.  \"\" means none."
      },
      {
        "name": "verb",
        "type": "String",
        "required": false,
        "description": "verb is a kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy.  \"*\" means all."
      },
      {
        "name": "version",
        "type": "String",
        "required": false,
        "description": "version is the API Version of the Resource.  \"*\" means all."
      }
    ]
  },
  "AuthorizationV1SelfSubjectAccessReviewInput": {
    "kind": "input",
    "description": "SelfSubjectAccessReview checks whether or the current user can perform an action.  Not filling in a spec.namespace means \"in all namespaces\".  Self is a special case, because users should always be able to check whether they can perform an action",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "AuthorizationV1SelfSubjectAccessReviewSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "AuthorizationV1SubjectAccessReviewStatusInput",
        "required": false
      }
    ]
  },
  "AuthorizationV1SelfSubjectAccessReviewSpecInput": {
    "kind": "input",
    "description": "SelfSubjectAccessReviewSpec is a description of the access request.  Exactly one of resourceAttributes and nonResourceAttributes must be set",
    "fields": [
      {
        "name": "nonResourceAttributes",
        "type": "AuthorizationV1NonResourceAttributesInput",
        "required": false
      },
      {
        "name": "resourceAttributes",
        "type": "AuthorizationV1ResourceAttributesInput",
        "required": false
      }
    ]
  },
  "AuthorizationV1SubjectAccessReviewStatusInput": {
    "kind": "input",
    "description": "SubjectAccessReviewStatus",
    "fields": [
      {
        "name": "allowed",
        "type": "Boolean!",
        "required": true,
        "description": "allowed is required. True if the action would be allowed, false otherwise."
      },
      {
        "name": "denied",
        "type": "Boolean",
        "required": false,
        "description": "denied is optional. True if the action would be denied, otherwise false. If both allowed is false and denied is false, then the authorizer has no opinion on whether to authorize the action. Denied may not be true if Allowed is true."
      },
      {
        "name": "evaluationError",
        "type": "String",
        "required": false,
        "description": "evaluationError is an indication that some error occurred during the authorization check. It is entirely possible to get an error and be able to continue determine authorization status in spite of it. For instance, RBAC can be missing a role, but enough roles are still present and bound to reason about the request."
      },
      {
        "name": "reason",
        "type": "String",
        "required": false,
        "description": "reason is optional.  It indicates why a request was allowed or denied."
      }
    ]
  },
  "Base64EncodedBinary": {
    "kind": "scalar",
    "description": "Binary data encoded using Base64"
  },
  "Base64EncodedBinaryFilter": {
    "kind": "input",
    "description": "A filter to be used against Base64EncodedBinary fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Base64EncodedBinary",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Base64EncodedBinary",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Base64EncodedBinary",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Base64EncodedBinary",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Base64EncodedBinary!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Base64EncodedBinary!]",
        "required": false,
        "description": "Not included in the specified list."
      }
    ]
  },
  "BigInt": {
    "kind": "scalar",
    "description": "A signed eight-byte integer. The upper big integer values are greater than the\nmax value for a JavaScript number. Therefore all big integers will be output as\nstrings and not numbers."
  },
  "BigIntFilter": {
    "kind": "input",
    "description": "A filter to be used against BigInt fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "BigInt",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "BigInt",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "BigInt",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "BigInt",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[BigInt!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[BigInt!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "BigInt",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "BigInt",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "BigInt",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "BigInt",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "Boolean": {
    "kind": "scalar",
    "description": "The `Boolean` scalar type represents `true` or `false`."
  },
  "BooleanFilter": {
    "kind": "input",
    "description": "A filter to be used against Boolean fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Boolean",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Boolean",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Boolean",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Boolean",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Boolean!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Boolean!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "Boolean",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "Boolean",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "Boolean",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "Boolean",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "BrowserFilter": {
    "kind": "input",
    "description": "A filter to be used against `Browser` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "sessionsByBrowser",
        "type": "BrowserToManySessionFilter",
        "required": false,
        "description": "Filter by the object’s `sessionsByBrowser` relation."
      },
      {
        "name": "sessionsByBrowserExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `sessionsByBrowser` exist."
      },
      {
        "name": "and",
        "type": "[BrowserFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[BrowserFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "BrowserFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "BrowserToManySessionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Session` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "SessionFilter",
        "required": false,
        "description": "Every related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "SessionFilter",
        "required": false,
        "description": "Some related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "SessionFilter",
        "required": false,
        "description": "No related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "BudgetCondition": {
    "kind": "input",
    "description": "A condition to be used against `Budget` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      },
      {
        "name": "budgetType",
        "type": "BudgetType",
        "required": false,
        "description": "Checks for equality with the object’s `budgetType` field."
      },
      {
        "name": "total",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `total` field."
      }
    ]
  },
  "BudgetedType": {
    "kind": "enum",
    "values": [
      {
        "name": "CAMPAIGN"
      },
      {
        "name": "AD_SET"
      }
    ]
  },
  "BudgetedTypeFilter": {
    "kind": "input",
    "description": "A filter to be used against BudgetedType fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "BudgetedType",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "BudgetedType",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "BudgetedType",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "BudgetedType",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[BudgetedType!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[BudgetedType!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "BudgetedType",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "BudgetedType",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "BudgetedType",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "BudgetedType",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "BudgetFilter": {
    "kind": "input",
    "description": "A filter to be used against `Budget` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "budgetType",
        "type": "BudgetTypeFilter",
        "required": false,
        "description": "Filter by the object’s `budgetType` field."
      },
      {
        "name": "total",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `total` field."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "creativeByCreativeIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `creativeByCreativeId` exists."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "and",
        "type": "[BudgetFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[BudgetFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "BudgetFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "BudgetsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Budget`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      },
      {
        "name": "BUDGET_TYPE_ASC"
      },
      {
        "name": "BUDGET_TYPE_DESC"
      },
      {
        "name": "TOTAL_ASC"
      },
      {
        "name": "TOTAL_DESC"
      }
    ]
  },
  "BudgetType": {
    "kind": "enum",
    "values": [
      {
        "name": "NONE"
      },
      {
        "name": "DAILY"
      },
      {
        "name": "LIFETIME"
      }
    ]
  },
  "BudgetTypeFilter": {
    "kind": "input",
    "description": "A filter to be used against BudgetType fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "BudgetType",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "BudgetType",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "BudgetType",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "BudgetType",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[BudgetType!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[BudgetType!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "BudgetType",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "BudgetType",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "BudgetType",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "BudgetType",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "Buildalpha1ArtifactAliasSpecAlias": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactAliasSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "alias",
        "type": "Buildalpha1ArtifactAliasSpecAlias!",
        "required": true
      },
      {
        "name": "targetRef",
        "type": "Buildalpha1ArtifactAliasSpecTargetRefInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactAliasSpecTargetRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "kind",
        "type": "Buildalpha1ArtifactAliasSpecTargetRefKind!",
        "required": true
      },
      {
        "name": "name",
        "type": "Buildalpha1ArtifactAliasSpecTargetRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactAliasSpecTargetRefKind": {
    "kind": "enum",
    "values": [
      {
        "name": "BuildProject"
      },
      {
        "name": "StreamingDeployment"
      },
      {
        "name": "ArtifactPublication"
      }
    ]
  },
  "Buildalpha1ArtifactAliasSpecTargetRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactAliasStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ArtifactAliasStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ArtifactAliasStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ArtifactAliasStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ArtifactAliasStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactAliasStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactAliasStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactAliasStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ArtifactAliasStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactAliasStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "conditions",
        "type": "[Buildalpha1ArtifactAliasStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ArtifactAliasStatusPhase",
        "required": false
      },
      {
        "name": "routeRef",
        "type": "Buildalpha1ArtifactAliasStatusRouteRefInput",
        "required": false
      },
      {
        "name": "url",
        "type": "URL",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactAliasStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1ArtifactAliasStatusRouteRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ArtifactAliasStatusRouteRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactAliasStatusRouteRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationSpecArtifactRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ArtifactPublicationSpecArtifactRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ArtifactPublicationSpecArtifactRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactPublicationSpecArtifactRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationSpecArtifactRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationSpecDesiredState": {
    "kind": "enum",
    "values": [
      {
        "name": "Published"
      },
      {
        "name": "Withdrawn"
      }
    ]
  },
  "Buildalpha1ArtifactPublicationSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactRef",
        "type": "Buildalpha1ArtifactPublicationSpecArtifactRefInput!",
        "required": true
      },
      {
        "name": "desiredState",
        "type": "Buildalpha1ArtifactPublicationSpecDesiredState!",
        "required": true
      },
      {
        "name": "requestNonce",
        "type": "Buildalpha1ArtifactPublicationSpecRequestNonce",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactPublicationSpecRequestNonce": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationStatusError": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "binding",
        "type": "JSON",
        "required": false
      },
      {
        "name": "error",
        "type": "Buildalpha1ArtifactPublicationStatusError",
        "required": false
      },
      {
        "name": "invalidationId",
        "type": "Buildalpha1ArtifactPublicationStatusInvalidationId",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "lastCheckedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ArtifactPublicationStatusPhase",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ArtifactPublicationStatusReason",
        "required": false
      },
      {
        "name": "url",
        "type": "Buildalpha1ArtifactPublicationStatusUrl",
        "required": false
      },
      {
        "name": "invalidationCallerReference",
        "type": "Buildalpha1ArtifactPublicationStatusInvalidationCallerReference",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactPublicationStatusInvalidationCallerReference": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationStatusInvalidationId": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Preparing"
      },
      {
        "name": "Published"
      },
      {
        "name": "Revoking"
      },
      {
        "name": "Withdrawn"
      }
    ]
  },
  "Buildalpha1ArtifactPublicationStatusReason": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactPublicationStatusUrl": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecAlias": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecArtifactId": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "alias",
        "type": "Buildalpha1ArtifactRouteSpecAlias",
        "required": false
      },
      {
        "name": "artifactId",
        "type": "Buildalpha1ArtifactRouteSpecArtifactId!",
        "required": true
      },
      {
        "name": "path",
        "type": "Buildalpha1ArtifactRouteSpecPath",
        "required": false
      },
      {
        "name": "presentation",
        "type": "Buildalpha1ArtifactRouteSpecPresentationInput",
        "required": false
      },
      {
        "name": "targetRef",
        "type": "Buildalpha1ArtifactRouteSpecTargetRefInput!",
        "required": true
      },
      {
        "name": "url",
        "type": "URL!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactRouteSpecPath": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecPresentationAnalyticsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "metaPixelIds",
        "type": "[Buildalpha1ArtifactRouteSpecPresentationAnalyticsMetaPixelIdsItems]",
        "required": false
      },
      {
        "name": "tiktokPixelIds",
        "type": "[Buildalpha1ArtifactRouteSpecPresentationAnalyticsTiktokPixelIdsItems]",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactRouteSpecPresentationAnalyticsMetaPixelIdsItems": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecPresentationAnalyticsTiktokPixelIdsItems": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecPresentationFallbackUrl": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecPresentationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "analytics",
        "type": "Buildalpha1ArtifactRouteSpecPresentationAnalyticsInput",
        "required": false
      },
      {
        "name": "fallbackUrl",
        "type": "Buildalpha1ArtifactRouteSpecPresentationFallbackUrl",
        "required": false
      },
      {
        "name": "forcePortrait",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "metadata",
        "type": "JSON",
        "required": false
      },
      {
        "name": "playerMaxWidth",
        "type": "Buildalpha1ArtifactRouteSpecPresentationPlayerMaxWidth",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactRouteSpecPresentationPlayerMaxWidth": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecTargetRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "kind",
        "type": "Buildalpha1ArtifactRouteSpecTargetRefKind!",
        "required": true
      },
      {
        "name": "name",
        "type": "Buildalpha1ArtifactRouteSpecTargetRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ArtifactRouteSpecTargetRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ArtifactRouteSpecTargetRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactRouteSpecTargetRefKind": {
    "kind": "enum",
    "values": [
      {
        "name": "BuildProject"
      },
      {
        "name": "StreamingDeployment"
      }
    ]
  },
  "Buildalpha1ArtifactRouteSpecTargetRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecTargetRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteSpecTargetRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ArtifactRouteStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ArtifactRouteStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ArtifactRouteStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ArtifactRouteStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ArtifactRouteStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ArtifactRouteStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "active",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1ArtifactRouteStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ArtifactRouteStatusPhase",
        "required": false
      },
      {
        "name": "resolvedArtifactRef",
        "type": "Buildalpha1ArtifactRouteStatusResolvedArtifactRefInput",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactRouteStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1ArtifactRouteStatusResolvedArtifactRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ArtifactRouteStatusResolvedArtifactRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ArtifactRouteStatusResolvedArtifactRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ArtifactRouteStatusResolvedArtifactRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ArtifactRouteStatusResolvedArtifactRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteStatusResolvedArtifactRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ArtifactRouteStatusResolvedArtifactRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceSpecHarborInput": {
    "kind": "input",
    "fields": [
      {
        "name": "project",
        "type": "Buildalpha1BuildArtifactSourceSpecHarborProject!",
        "required": true
      },
      {
        "name": "projectId",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "repository",
        "type": "Buildalpha1BuildArtifactSourceSpecHarborRepository!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSourceSpecHarborProject": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceSpecHarborRepository": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "harbor",
        "type": "Buildalpha1BuildArtifactSourceSpecHarborInput!",
        "required": true
      },
      {
        "name": "projectRef",
        "type": "Buildalpha1BuildArtifactSourceSpecProjectRefInput!",
        "required": true
      },
      {
        "name": "workspaceUid",
        "type": "Buildalpha1BuildArtifactSourceSpecWorkspaceUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSourceSpecProjectRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildArtifactSourceSpecProjectRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildArtifactSourceSpecProjectRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSourceSpecProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceSpecProjectRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceSpecWorkspaceUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "lastScanTime",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "observedRequest",
        "type": "Buildalpha1BuildArtifactSourceStatusObservedRequest",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1BuildArtifactSourceStatusPhase",
        "required": false
      },
      {
        "name": "skipped",
        "type": "[Buildalpha1BuildArtifactSourceStatusSkippedItemsInput]",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactSourceStatusObservedRequest": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSourceStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1BuildArtifactSourceStatusSkippedItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "digest",
        "type": "String",
        "required": false
      },
      {
        "name": "reason",
        "type": "String",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecCapabilitiesItems": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecCatalogInput": {
    "kind": "input",
    "fields": [
      {
        "name": "metadataDigests",
        "type": "[Buildalpha1BuildArtifactSpecCatalogMetadataDigestsItems]!",
        "required": true
      },
      {
        "name": "sourceRef",
        "type": "Buildalpha1BuildArtifactSpecCatalogSourceRefInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecCatalogMetadataDigestsItems": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecCatalogSourceRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildArtifactSpecCatalogSourceRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildArtifactSpecCatalogSourceRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecCatalogSourceRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecCatalogSourceRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecDeliveryEntrypoint": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecDeliveryInput": {
    "kind": "input",
    "fields": [
      {
        "name": "entrypoint",
        "type": "Buildalpha1BuildArtifactSpecDeliveryEntrypoint",
        "required": false
      },
      {
        "name": "kind",
        "type": "Buildalpha1BuildArtifactSpecDeliveryKind!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecDeliveryKind": {
    "kind": "enum",
    "values": [
      {
        "name": "webgl"
      },
      {
        "name": "download"
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "capabilities",
        "type": "[Buildalpha1BuildArtifactSpecCapabilitiesItems]",
        "required": false
      },
      {
        "name": "catalog",
        "type": "Buildalpha1BuildArtifactSpecCatalogInput",
        "required": false
      },
      {
        "name": "createdAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "delivery",
        "type": "Buildalpha1BuildArtifactSpecDeliveryInput",
        "required": false
      },
      {
        "name": "oci",
        "type": "Buildalpha1BuildArtifactSpecOciInput",
        "required": false
      },
      {
        "name": "platformDescriptors",
        "type": "[Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsInput]",
        "required": false
      },
      {
        "name": "platforms",
        "type": "[Buildalpha1BuildArtifactSpecPlatformsItems]!",
        "required": true
      },
      {
        "name": "plugins",
        "type": "JSON",
        "required": false
      },
      {
        "name": "projectRef",
        "type": "Buildalpha1BuildArtifactSpecProjectRefInput!",
        "required": true
      },
      {
        "name": "revision",
        "type": "Buildalpha1BuildArtifactSpecRevision",
        "required": false
      },
      {
        "name": "runtimeContract",
        "type": "Buildalpha1BuildArtifactSpecRuntimeContract!",
        "required": true
      },
      {
        "name": "unityVersion",
        "type": "Buildalpha1BuildArtifactSpecUnityVersion",
        "required": false
      },
      {
        "name": "webgl",
        "type": "Buildalpha1BuildArtifactSpecWebglInput",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecOciDigest": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecOciInput": {
    "kind": "input",
    "fields": [
      {
        "name": "digest",
        "type": "Buildalpha1BuildArtifactSpecOciDigest!",
        "required": true
      },
      {
        "name": "repository",
        "type": "Buildalpha1BuildArtifactSpecOciRepository!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecOciRepository": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsArchitecture": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "architecture",
        "type": "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsArchitecture",
        "required": false
      },
      {
        "name": "os",
        "type": "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsOs!",
        "required": true
      },
      {
        "name": "osVersion",
        "type": "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsOsVersion",
        "required": false
      },
      {
        "name": "variant",
        "type": "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsVariant",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsOs": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsOsVersion": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecPlatformDescriptorsItemsVariant": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecPlatformsItems": {
    "kind": "enum",
    "values": [
      {
        "name": "linux"
      },
      {
        "name": "windows"
      },
      {
        "name": "webgl"
      },
      {
        "name": "download"
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecProjectRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildArtifactSpecProjectRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1BuildArtifactSpecProjectRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildArtifactSpecProjectRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecProjectRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecProjectRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecRevision": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecRuntimeContract": {
    "kind": "enum",
    "values": [
      {
        "name": "legacy_windows_v1"
      },
      {
        "name": "multiplatform_v1"
      },
      {
        "name": "webgl_v1"
      },
      {
        "name": "download_v1"
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecUnityVersion": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecWebglDigest": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecWebglInput": {
    "kind": "input",
    "fields": [
      {
        "name": "digest",
        "type": "Buildalpha1BuildArtifactSpecWebglDigest",
        "required": false
      },
      {
        "name": "oci",
        "type": "Buildalpha1BuildArtifactSpecWebglOciInput",
        "required": false
      },
      {
        "name": "url",
        "type": "URL",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecWebglOciDigest": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactSpecWebglOciInput": {
    "kind": "input",
    "fields": [
      {
        "name": "digest",
        "type": "Buildalpha1BuildArtifactSpecWebglOciDigest!",
        "required": true
      },
      {
        "name": "repository",
        "type": "Buildalpha1BuildArtifactSpecWebglOciRepository!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactSpecWebglOciRepository": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1BuildArtifactStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1BuildArtifactStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildArtifactStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1BuildArtifactStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildArtifactStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1BuildArtifactStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1BuildArtifactStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "catalogAvailable",
        "type": "Boolean",
        "required": false,
        "description": "Whether this source-bound immutable artifact identity remains eligible in the latest successful Harbor scan."
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1BuildArtifactStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1BuildArtifactStatusPhase",
        "required": false
      },
      {
        "name": "ready",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "verifiedPlatforms",
        "type": "[Buildalpha1BuildArtifactStatusVerifiedPlatformsItems]",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildArtifactStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1BuildArtifactStatusVerifiedPlatformsItems": {
    "kind": "enum",
    "values": [
      {
        "name": "linux"
      },
      {
        "name": "windows"
      },
      {
        "name": "webgl"
      }
    ]
  },
  "Buildalpha1BuildProjectSpecDisplayName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "displayName",
        "type": "Buildalpha1BuildProjectSpecDisplayName!",
        "required": true
      },
      {
        "name": "lfs",
        "type": "Buildalpha1BuildProjectSpecLfsInput",
        "required": false
      },
      {
        "name": "presentation",
        "type": "Buildalpha1BuildProjectSpecPresentationInput",
        "required": false
      },
      {
        "name": "runtimeAppSettings",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "runtimeDefaults",
        "type": "Buildalpha1BuildProjectSpecRuntimeDefaultsInput",
        "required": false
      },
      {
        "name": "sessionVideoRecording",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "source",
        "type": "Buildalpha1BuildProjectSpecSourceInput!",
        "required": true
      },
      {
        "name": "targets",
        "type": "Buildalpha1BuildProjectSpecTargetsInput!",
        "required": true
      },
      {
        "name": "unity",
        "type": "Buildalpha1BuildProjectSpecUnityInput!",
        "required": true
      },
      {
        "name": "webgl",
        "type": "Buildalpha1BuildProjectSpecWebglInput",
        "required": false
      },
      {
        "name": "webglPublicationRef",
        "type": "Buildalpha1BuildProjectSpecWebglPublicationRefInput",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecLfsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "enabled",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "unlimited",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecPresentationAnalyticsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "metaPixelIds",
        "type": "[Buildalpha1BuildProjectSpecPresentationAnalyticsMetaPixelIdsItems]",
        "required": false
      },
      {
        "name": "tiktokPixelIds",
        "type": "[Buildalpha1BuildProjectSpecPresentationAnalyticsTiktokPixelIdsItems]",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecPresentationAnalyticsMetaPixelIdsItems": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecPresentationAnalyticsTiktokPixelIdsItems": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecPresentationFallbackUrl": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecPresentationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "analytics",
        "type": "Buildalpha1BuildProjectSpecPresentationAnalyticsInput",
        "required": false
      },
      {
        "name": "fallbackUrl",
        "type": "Buildalpha1BuildProjectSpecPresentationFallbackUrl",
        "required": false
      },
      {
        "name": "forcePortrait",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "metadata",
        "type": "JSON",
        "required": false
      },
      {
        "name": "playerMaxWidth",
        "type": "Buildalpha1BuildProjectSpecPresentationPlayerMaxWidth",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecPresentationPlayerMaxWidth": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecRuntimeDefaultsIdlePolicy": {
    "kind": "enum",
    "values": [
      {
        "name": "quit"
      },
      {
        "name": "idle"
      }
    ]
  },
  "Buildalpha1BuildProjectSpecRuntimeDefaultsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "idlePolicy",
        "type": "Buildalpha1BuildProjectSpecRuntimeDefaultsIdlePolicy",
        "required": false
      },
      {
        "name": "maxBitrate",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxEncodingDimension",
        "type": "Int",
        "required": false
      },
      {
        "name": "minBitrate",
        "type": "Int",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecSourceCredentialBindingRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectSpecSourceCredentialBindingRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectSpecSourceCredentialBindingRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecSourceGitInput": {
    "kind": "input",
    "fields": [
      {
        "name": "repository",
        "type": "URL!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectSpecSourceInput": {
    "kind": "input",
    "fields": [
      {
        "name": "credentialBindingRef",
        "type": "Buildalpha1BuildProjectSpecSourceCredentialBindingRefInput",
        "required": false
      },
      {
        "name": "git",
        "type": "Buildalpha1BuildProjectSpecSourceGitInput",
        "required": false
      },
      {
        "name": "plastic",
        "type": "Buildalpha1BuildProjectSpecSourcePlasticInput",
        "required": false
      },
      {
        "name": "provider",
        "type": "Buildalpha1BuildProjectSpecSourceProvider!",
        "required": true
      },
      {
        "name": "revision",
        "type": "Buildalpha1BuildProjectSpecSourceRevision",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecSourcePlasticInput": {
    "kind": "input",
    "fields": [
      {
        "name": "repository",
        "type": "Buildalpha1BuildProjectSpecSourcePlasticRepository!",
        "required": true
      },
      {
        "name": "server",
        "type": "Buildalpha1BuildProjectSpecSourcePlasticServer!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectSpecSourcePlasticRepository": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecSourcePlasticServer": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecSourceProvider": {
    "kind": "enum",
    "values": [
      {
        "name": "git"
      },
      {
        "name": "plastic"
      }
    ]
  },
  "Buildalpha1BuildProjectSpecSourceRevision": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecTargetsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "linux",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "webgl",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "windows",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectSpecUnityInput": {
    "kind": "input",
    "fields": [
      {
        "name": "projectPath",
        "type": "Buildalpha1BuildProjectSpecUnityProjectPath!",
        "required": true
      },
      {
        "name": "version",
        "type": "Buildalpha1BuildProjectSpecUnityVersion!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectSpecUnityProjectPath": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecUnityVersion": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecWebglGraphicsApIsItems": {
    "kind": "enum",
    "values": [
      {
        "name": "WebGPU"
      },
      {
        "name": "OpenGLES3"
      }
    ]
  },
  "Buildalpha1BuildProjectSpecWebglInput": {
    "kind": "input",
    "fields": [
      {
        "name": "releasePolicy",
        "type": "Buildalpha1BuildProjectSpecWebglReleasePolicy",
        "required": false
      },
      {
        "name": "traceSessionInputs",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "graphicsApIs",
        "type": "[Buildalpha1BuildProjectSpecWebglGraphicsApIsItems]",
        "required": false,
        "description": "Web Player Settings graphics APIs as UnityEngine.Rendering.GraphicsDeviceType names, preferred first. Absent keeps the project's Player Settings."
      }
    ]
  },
  "Buildalpha1BuildProjectSpecWebglPublicationRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectSpecWebglPublicationRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildProjectSpecWebglPublicationRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectSpecWebglPublicationRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecWebglPublicationRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectSpecWebglReleasePolicy": {
    "kind": "enum",
    "values": [
      {
        "name": "latest"
      },
      {
        "name": "pinned"
      }
    ]
  },
  "Buildalpha1BuildProjectStatusActiveBuildRefsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectStatusActiveBuildRefsItemsName!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusActiveBuildRefsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusBuildStorageFilesClientId": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusBuildStorageFilesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "clientId",
        "type": "Buildalpha1BuildProjectStatusBuildStorageFilesClientId!",
        "required": true
      },
      {
        "name": "prefix",
        "type": "Buildalpha1BuildProjectStatusBuildStorageFilesPrefix!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusBuildStorageFilesPrefix": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusBuildStorageInput": {
    "kind": "input",
    "description": "Secretless workload identities for this project's generated files and published player, each bound to one build ServiceAccount.",
    "fields": [
      {
        "name": "files",
        "type": "Buildalpha1BuildProjectStatusBuildStorageFilesInput!",
        "required": true
      },
      {
        "name": "publication",
        "type": "Buildalpha1BuildProjectStatusBuildStoragePublicationInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusBuildStoragePublicationClientId": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusBuildStoragePublicationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "clientId",
        "type": "Buildalpha1BuildProjectStatusBuildStoragePublicationClientId!",
        "required": true
      },
      {
        "name": "prefix",
        "type": "Buildalpha1BuildProjectStatusBuildStoragePublicationPrefix!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusBuildStoragePublicationPrefix": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1BuildProjectStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1BuildProjectStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildProjectStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1BuildProjectStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1BuildProjectStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "webglLastPromotedOrder",
        "type": "[String]",
        "required": false
      },
      {
        "name": "webglPublicationRef",
        "type": "Buildalpha1BuildProjectStatusWebglPublicationRefInput",
        "required": false
      },
      {
        "name": "activeBuildRefs",
        "type": "[Buildalpha1BuildProjectStatusActiveBuildRefsItemsInput]",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1BuildProjectStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "latestArtifactRefs",
        "type": "[Buildalpha1BuildProjectStatusLatestArtifactRefsItemsInput]",
        "required": false
      },
      {
        "name": "lfsAccess",
        "type": "Buildalpha1BuildProjectStatusLfsAccessInput",
        "required": false
      },
      {
        "name": "lfsConfiguration",
        "type": "Buildalpha1BuildProjectStatusLfsConfigurationInput",
        "required": false
      },
      {
        "name": "libraryCache",
        "type": "Buildalpha1BuildProjectStatusLibraryCacheInput",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1BuildProjectStatusPhase",
        "required": false
      },
      {
        "name": "releaseRef",
        "type": "Buildalpha1BuildProjectStatusReleaseRefInput",
        "required": false
      },
      {
        "name": "resolvedUnityVersion",
        "type": "Buildalpha1BuildProjectStatusResolvedUnityVersion",
        "required": false
      },
      {
        "name": "sourceRevision",
        "type": "Buildalpha1BuildProjectStatusSourceRevision",
        "required": false
      },
      {
        "name": "buildStorage",
        "type": "Buildalpha1BuildProjectStatusBuildStorageInput",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectStatusLatestArtifactRefsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectStatusLatestArtifactRefsItemsName!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusLatestArtifactRefsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusLfsAccessBuildClientId": {
    "kind": "scalar",
    "description": "Secretless Keycloak client bound to the build execution ServiceAccount, on the legacy route."
  },
  "Buildalpha1BuildProjectStatusLfsAccessInput": {
    "kind": "input",
    "description": "This project's build identity on the workspace LfsRepository for its repository.",
    "fields": [
      {
        "name": "buildClientId",
        "type": "Buildalpha1BuildProjectStatusLfsAccessBuildClientId",
        "required": false,
        "description": "Secretless Keycloak client bound to the build execution ServiceAccount, on the legacy route."
      },
      {
        "name": "repositoryId",
        "type": "UUID",
        "required": false,
        "description": "Enrollment the build identity is granted on."
      },
      {
        "name": "repositoryRef",
        "type": "Buildalpha1BuildProjectStatusLfsAccessRepositoryRefInput!",
        "required": true
      },
      {
        "name": "url",
        "type": "URL!",
        "required": true,
        "description": "Repository endpoint the build tasks use."
      }
    ]
  },
  "Buildalpha1BuildProjectStatusLfsAccessRepositoryRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectStatusLfsAccessRepositoryRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusLfsAccessRepositoryRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusLfsConfigurationBuildClientId": {
    "kind": "scalar",
    "description": "Secretless Keycloak client bound to the build execution ServiceAccount."
  },
  "Buildalpha1BuildProjectStatusLfsConfigurationClientId": {
    "kind": "scalar",
    "description": "Keycloak client whose secret is committed to .lfsconfig."
  },
  "Buildalpha1BuildProjectStatusLfsConfigurationInput": {
    "kind": "input",
    "description": "Recorded before LfsRepository existed; the workspace LfsRepository adopts it. Not written any more.",
    "fields": [
      {
        "name": "buildClientId",
        "type": "Buildalpha1BuildProjectStatusLfsConfigurationBuildClientId",
        "required": false,
        "description": "Secretless Keycloak client bound to the build execution ServiceAccount."
      },
      {
        "name": "clientId",
        "type": "Buildalpha1BuildProjectStatusLfsConfigurationClientId",
        "required": false,
        "description": "Keycloak client whose secret is committed to .lfsconfig."
      },
      {
        "name": "commitUrl",
        "type": "URL",
        "required": false
      },
      {
        "name": "managed",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "repository",
        "type": "Buildalpha1BuildProjectStatusLfsConfigurationRepository!",
        "required": true
      },
      {
        "name": "repositoryId",
        "type": "UUID",
        "required": false,
        "description": "Immutable UUID owned by the LFS enrollment service."
      },
      {
        "name": "revision",
        "type": "Buildalpha1BuildProjectStatusLfsConfigurationRevision!",
        "required": true
      },
      {
        "name": "unlimited",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "url",
        "type": "URL",
        "required": false,
        "description": "Repository endpoint on the AppMana LFS server."
      }
    ]
  },
  "Buildalpha1BuildProjectStatusLfsConfigurationRepository": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusLfsConfigurationRevision": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusLibraryCacheClientId": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusLibraryCacheInput": {
    "kind": "input",
    "description": "Secretless workload identity and immutable project prefix for Library archives.",
    "fields": [
      {
        "name": "clientId",
        "type": "Buildalpha1BuildProjectStatusLibraryCacheClientId!",
        "required": true
      },
      {
        "name": "prefix",
        "type": "Buildalpha1BuildProjectStatusLibraryCachePrefix!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusLibraryCachePrefix": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1BuildProjectStatusReleaseRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectStatusReleaseRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1BuildProjectStatusReleaseRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildProjectStatusReleaseRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildProjectStatusReleaseRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusReleaseRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusReleaseRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusResolvedUnityVersion": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusSourceRevision": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusWebglPublicationRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildProjectStatusWebglPublicationRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildProjectStatusWebglPublicationRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildProjectStatusWebglPublicationRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildProjectStatusWebglPublicationRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "projectRef",
        "type": "Buildalpha1BuildRequestSpecProjectRefInput!",
        "required": true
      },
      {
        "name": "reason",
        "type": "Buildalpha1BuildRequestSpecReason!",
        "required": true
      },
      {
        "name": "revision",
        "type": "Buildalpha1BuildRequestSpecRevision!",
        "required": true
      },
      {
        "name": "targets",
        "type": "Buildalpha1BuildRequestSpecTargetsInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildRequestSpecProjectRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildRequestSpecProjectRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildRequestSpecProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestSpecReason": {
    "kind": "enum",
    "values": [
      {
        "name": "manual"
      },
      {
        "name": "source_event"
      },
      {
        "name": "retry"
      }
    ]
  },
  "Buildalpha1BuildRequestSpecRevision": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestSpecTargetsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "linux",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "webgl",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "windows",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildRequestStatusArtifactRefsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildRequestStatusArtifactRefsItemsName!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildRequestStatusArtifactRefsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1BuildRequestStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1BuildRequestStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildRequestStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1BuildRequestStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1BuildRequestStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1BuildRequestStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactRefs",
        "type": "[Buildalpha1BuildRequestStatusArtifactRefsItemsInput]",
        "required": false
      },
      {
        "name": "completedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1BuildRequestStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1BuildRequestStatusPhase",
        "required": false
      },
      {
        "name": "pipelineRuns",
        "type": "[Buildalpha1BuildRequestStatusPipelineRunsItemsInput]",
        "required": false
      },
      {
        "name": "startedAt",
        "type": "DateTime",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildRequestStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1BuildRequestStatusPipelineRunsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1BuildRequestStatusPipelineRunsItemsName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1BuildRequestStatusPipelineRunsItemsNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1BuildRequestStatusPipelineRunsItemsUid",
        "required": false
      }
    ]
  },
  "Buildalpha1BuildRequestStatusPipelineRunsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestStatusPipelineRunsItemsNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1BuildRequestStatusPipelineRunsItemsUid": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetSpecDisplayName": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetSpecExecutionClassRefsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ClusterTargetSpecExecutionClassRefsItemsName!",
        "required": true
      }
    ]
  },
  "Buildalpha1ClusterTargetSpecExecutionClassRefsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "displayName",
        "type": "Buildalpha1ClusterTargetSpecDisplayName!",
        "required": true
      },
      {
        "name": "enabled",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "executionClassRefs",
        "type": "[Buildalpha1ClusterTargetSpecExecutionClassRefsItemsInput]!",
        "required": true
      },
      {
        "name": "platforms",
        "type": "Buildalpha1ClusterTargetSpecPlatformsInput!",
        "required": true
      },
      {
        "name": "region",
        "type": "Buildalpha1ClusterTargetSpecRegion!",
        "required": true
      },
      {
        "name": "targetId",
        "type": "Buildalpha1ClusterTargetSpecTargetId!",
        "required": true
      }
    ]
  },
  "Buildalpha1ClusterTargetSpecPlatformsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "linux",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "windows",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1ClusterTargetSpecRegion": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetSpecTargetId": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ClusterTargetStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ClusterTargetStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ClusterTargetStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ClusterTargetStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ClusterTargetStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ClusterTargetStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ClusterTargetStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "conditions",
        "type": "[Buildalpha1ClusterTargetStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "lastProbeTime",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ClusterTargetStatusPhase",
        "required": false
      },
      {
        "name": "reachable",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1ClusterTargetStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecAgentWorkspaceGroupsItems": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecAgentWorkspaceInput": {
    "kind": "input",
    "description": "Agent sandboxes for this workspace's subject, in a namespace of their own (<workspace>-sandbox). groups are nominated trees of the shared export.",
    "fields": [
      {
        "name": "enabled",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "groups",
        "type": "[Buildalpha1ExecutionClassSpecAgentWorkspaceGroupsItems]",
        "required": false
      },
      {
        "name": "maxSandboxes",
        "type": "Int",
        "required": false
      },
      {
        "name": "storage",
        "type": "Buildalpha1ExecutionClassSpecAgentWorkspaceStorage",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecAgentWorkspaceStorage": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecAllowedBuildTargetsItems": {
    "kind": "enum",
    "values": [
      {
        "name": "linux"
      },
      {
        "name": "windows"
      },
      {
        "name": "webgl"
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecAllowedClusterTargetsItems": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecChartsBuildInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ExecutionClassSpecChartsBuildName!",
        "required": true
      },
      {
        "name": "version",
        "type": "Buildalpha1ExecutionClassSpecChartsBuildVersion!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecChartsBuildName": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecChartsBuildVersion": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecChartsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "build",
        "type": "Buildalpha1ExecutionClassSpecChartsBuildInput!",
        "required": true
      },
      {
        "name": "streaming",
        "type": "Buildalpha1ExecutionClassSpecChartsStreamingInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecChartsStreamingInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ExecutionClassSpecChartsStreamingName!",
        "required": true
      },
      {
        "name": "version",
        "type": "Buildalpha1ExecutionClassSpecChartsStreamingVersion!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecChartsStreamingName": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecChartsStreamingVersion": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecDefaultResourcesCpu": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecDefaultResourcesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1ExecutionClassSpecDefaultResourcesCpu!",
        "required": true
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy GPU VRAM budget in GiB; use gpuMemoryMiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "GPU VRAM budget in MiB."
      },
      {
        "name": "memory",
        "type": "Buildalpha1ExecutionClassSpecDefaultResourcesMemory!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecDefaultResourcesMemory": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecDisplayName": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "allowedBuildTargets",
        "type": "[Buildalpha1ExecutionClassSpecAllowedBuildTargetsItems]!",
        "required": true
      },
      {
        "name": "allowedClusterTargets",
        "type": "[Buildalpha1ExecutionClassSpecAllowedClusterTargetsItems]!",
        "required": true
      },
      {
        "name": "charts",
        "type": "Buildalpha1ExecutionClassSpecChartsInput!",
        "required": true
      },
      {
        "name": "defaultResources",
        "type": "Buildalpha1ExecutionClassSpecDefaultResourcesInput!",
        "required": true
      },
      {
        "name": "displayName",
        "type": "Buildalpha1ExecutionClassSpecDisplayName!",
        "required": true
      },
      {
        "name": "isolation",
        "type": "Buildalpha1ExecutionClassSpecIsolationInput!",
        "required": true
      },
      {
        "name": "maxConcurrentBuilds",
        "type": "Int!",
        "required": true
      },
      {
        "name": "maxDeployments",
        "type": "Int!",
        "required": true
      },
      {
        "name": "maxProjects",
        "type": "Int!",
        "required": true
      },
      {
        "name": "maximumResources",
        "type": "Buildalpha1ExecutionClassSpecMaximumResourcesInput!",
        "required": true
      },
      {
        "name": "namespaceQuotaOverrides",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesInput",
        "required": false
      },
      {
        "name": "runtimeAppSettings",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "sessionVideoRecording",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "storage",
        "type": "Buildalpha1ExecutionClassSpecStorageInput!",
        "required": true
      },
      {
        "name": "agentWorkspace",
        "type": "Buildalpha1ExecutionClassSpecAgentWorkspaceInput",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecIsolationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "networkPolicyProfile",
        "type": "Buildalpha1ExecutionClassSpecIsolationNetworkPolicyProfile!",
        "required": true
      },
      {
        "name": "runtimeClassName",
        "type": "Buildalpha1ExecutionClassSpecIsolationRuntimeClassName",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecIsolationNetworkPolicyProfile": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecIsolationRuntimeClassName": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecMaximumResourcesCpu": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecMaximumResourcesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1ExecutionClassSpecMaximumResourcesCpu!",
        "required": true
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy GPU VRAM budget in GiB; use gpuMemoryMiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "GPU VRAM budget in MiB."
      },
      {
        "name": "memory",
        "type": "Buildalpha1ExecutionClassSpecMaximumResourcesMemory!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecMaximumResourcesMemory": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesBuildCpu": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesBuildInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesBuildCpu",
        "required": false
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "memory",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesBuildMemory",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesBuildMemory": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesControlCpu": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesControlInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesControlCpu",
        "required": false
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "memory",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesControlMemory",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesControlMemory": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "build",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesBuildInput",
        "required": false
      },
      {
        "name": "control",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesControlInput",
        "required": false
      },
      {
        "name": "runtime",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesRuntimeInput",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesRuntimeCpu": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesRuntimeInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesRuntimeCpu",
        "required": false
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "memory",
        "type": "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesRuntimeMemory",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecNamespaceQuotaOverridesRuntimeMemory": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecStorageBuildClass": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassSpecStorageInput": {
    "kind": "input",
    "fields": [
      {
        "name": "buildClass",
        "type": "Buildalpha1ExecutionClassSpecStorageBuildClass!",
        "required": true
      },
      {
        "name": "runtimeClass",
        "type": "Buildalpha1ExecutionClassSpecStorageRuntimeClass!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassSpecStorageRuntimeClass": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ExecutionClassStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ExecutionClassStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ExecutionClassStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ExecutionClassStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ExecutionClassStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ExecutionClassStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ExecutionClassStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "available",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1ExecutionClassStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ExecutionClassStatusPhase",
        "required": false
      }
    ]
  },
  "Buildalpha1ExecutionClassStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1LegacyMigrationSpecArtifactRefInput": {
    "kind": "input",
    "description": "The BuildArtifact to stream at the runtime stage; defaults to the newest multiplatform artifact with an OCI digest.",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1LegacyMigrationSpecArtifactRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationSpecArtifactRefName": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactRef",
        "type": "Buildalpha1LegacyMigrationSpecArtifactRefInput",
        "required": false
      },
      {
        "name": "project",
        "type": "Buildalpha1LegacyMigrationSpecProject!",
        "required": true
      },
      {
        "name": "runtimeContract",
        "type": "Buildalpha1LegacyMigrationSpecRuntimeContract",
        "required": false
      },
      {
        "name": "snapshot",
        "type": "JSON!",
        "required": true,
        "description": "The legacy SQL migration snapshot (schemaVersion 1) captured when the migration was created."
      },
      {
        "name": "stage",
        "type": "Buildalpha1LegacyMigrationSpecStage!",
        "required": true
      },
      {
        "name": "targetNamespace",
        "type": "Buildalpha1LegacyMigrationSpecTargetNamespace",
        "required": false
      }
    ]
  },
  "Buildalpha1LegacyMigrationSpecProject": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationSpecRuntimeContract": {
    "kind": "enum",
    "values": [
      {
        "name": "legacy_windows_v1"
      },
      {
        "name": "multiplatform_v1"
      },
      {
        "name": "webgl_v1"
      }
    ]
  },
  "Buildalpha1LegacyMigrationSpecStage": {
    "kind": "enum",
    "description": "The furthest stage the administrator has approved; the operator advances one stage per pass.",
    "values": [
      {
        "name": "observation"
      },
      {
        "name": "candidate"
      },
      {
        "name": "runtime"
      }
    ]
  },
  "Buildalpha1LegacyMigrationSpecTargetNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusActivationId": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusAdoptionRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusArtifactRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "digest",
        "type": "String",
        "required": false
      },
      {
        "name": "name",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusBundleId": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusBundleSha256": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusCandidateRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1LegacyMigrationStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1LegacyMigrationStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1LegacyMigrationStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1LegacyMigrationStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusDeploymentRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusFailureMessage": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusFailureReason": {
    "kind": "enum",
    "values": [
      {
        "name": "InvalidConfiguration"
      },
      {
        "name": "Blocked"
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "activationId",
        "type": "Buildalpha1LegacyMigrationStatusActivationId",
        "required": false
      },
      {
        "name": "adoptionRef",
        "type": "Buildalpha1LegacyMigrationStatusAdoptionRefInput",
        "required": false
      },
      {
        "name": "artifactRef",
        "type": "Buildalpha1LegacyMigrationStatusArtifactRefInput",
        "required": false
      },
      {
        "name": "bundleId",
        "type": "Buildalpha1LegacyMigrationStatusBundleId",
        "required": false
      },
      {
        "name": "bundleSha256",
        "type": "Buildalpha1LegacyMigrationStatusBundleSha256",
        "required": false
      },
      {
        "name": "candidateRef",
        "type": "Buildalpha1LegacyMigrationStatusCandidateRefInput",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1LegacyMigrationStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "deploymentRef",
        "type": "Buildalpha1LegacyMigrationStatusDeploymentRefInput",
        "required": false
      },
      {
        "name": "failureMessage",
        "type": "Buildalpha1LegacyMigrationStatusFailureMessage",
        "required": false
      },
      {
        "name": "failureReason",
        "type": "Buildalpha1LegacyMigrationStatusFailureReason",
        "required": false
      },
      {
        "name": "importReport",
        "type": "JSON",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "legacyReleases",
        "type": "[Buildalpha1LegacyMigrationStatusLegacyReleasesItemsInput]",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "observedStage",
        "type": "Buildalpha1LegacyMigrationStatusObservedStage",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1LegacyMigrationStatusPhase",
        "required": false
      },
      {
        "name": "runtimeActivationId",
        "type": "Buildalpha1LegacyMigrationStatusRuntimeActivationId",
        "required": false
      },
      {
        "name": "warnings",
        "type": "[Buildalpha1LegacyMigrationStatusWarningsItems]",
        "required": false
      },
      {
        "name": "workspaceNamespace",
        "type": "Buildalpha1LegacyMigrationStatusWorkspaceNamespace",
        "required": false
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusLegacyReleasesItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "uid",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusObservedStage": {
    "kind": "enum",
    "values": [
      {
        "name": "observation"
      },
      {
        "name": "candidate"
      },
      {
        "name": "runtime"
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Imported"
      },
      {
        "name": "CandidateActivated"
      },
      {
        "name": "RuntimeActivated"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1LegacyMigrationStatusRuntimeActivationId": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusWarningsItems": {
    "kind": "scalar"
  },
  "Buildalpha1LegacyMigrationStatusWorkspaceNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositorySpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "source",
        "type": "Buildalpha1LfsRepositorySpecSourceInput!",
        "required": true
      },
      {
        "name": "unlimited",
        "type": "Boolean",
        "required": false,
        "description": "Commit the repository credential to .lfsconfig on the source revision."
      }
    ]
  },
  "Buildalpha1LfsRepositorySpecSourceCredentialBindingRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1LfsRepositorySpecSourceCredentialBindingRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1LfsRepositorySpecSourceCredentialBindingRefName": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositorySpecSourceGitInput": {
    "kind": "input",
    "fields": [
      {
        "name": "repository",
        "type": "URL!",
        "required": true
      }
    ]
  },
  "Buildalpha1LfsRepositorySpecSourceInput": {
    "kind": "input",
    "fields": [
      {
        "name": "credentialBindingRef",
        "type": "Buildalpha1LfsRepositorySpecSourceCredentialBindingRefInput",
        "required": false
      },
      {
        "name": "git",
        "type": "Buildalpha1LfsRepositorySpecSourceGitInput",
        "required": false
      },
      {
        "name": "plastic",
        "type": "Buildalpha1LfsRepositorySpecSourcePlasticInput",
        "required": false
      },
      {
        "name": "provider",
        "type": "Buildalpha1LfsRepositorySpecSourceProvider!",
        "required": true
      },
      {
        "name": "revision",
        "type": "Buildalpha1LfsRepositorySpecSourceRevision",
        "required": false
      }
    ]
  },
  "Buildalpha1LfsRepositorySpecSourcePlasticInput": {
    "kind": "input",
    "fields": [
      {
        "name": "repository",
        "type": "Buildalpha1LfsRepositorySpecSourcePlasticRepository!",
        "required": true
      },
      {
        "name": "server",
        "type": "Buildalpha1LfsRepositorySpecSourcePlasticServer!",
        "required": true
      }
    ]
  },
  "Buildalpha1LfsRepositorySpecSourcePlasticRepository": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositorySpecSourcePlasticServer": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositorySpecSourceProvider": {
    "kind": "enum",
    "values": [
      {
        "name": "git"
      },
      {
        "name": "plastic"
      }
    ]
  },
  "Buildalpha1LfsRepositorySpecSourceRevision": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1LfsRepositoryStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1LfsRepositoryStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1LfsRepositoryStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1LfsRepositoryStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1LfsRepositoryStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1LfsRepositoryStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "conditions",
        "type": "[Buildalpha1LfsRepositoryStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "lfsConfiguration",
        "type": "Buildalpha1LfsRepositoryStatusLfsConfigurationInput",
        "required": false
      },
      {
        "name": "lfsObjects",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsInput",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1LfsRepositoryStatusPhase",
        "required": false
      }
    ]
  },
  "Buildalpha1LfsRepositoryStatusLfsConfigurationClientId": {
    "kind": "scalar",
    "description": "Keycloak client whose secret is committed to .lfsconfig, for repositories still on the legacy route."
  },
  "Buildalpha1LfsRepositoryStatusLfsConfigurationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "clientId",
        "type": "Buildalpha1LfsRepositoryStatusLfsConfigurationClientId",
        "required": false,
        "description": "Keycloak client whose secret is committed to .lfsconfig, for repositories still on the legacy route."
      },
      {
        "name": "commitUrl",
        "type": "URL",
        "required": false
      },
      {
        "name": "managed",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "repository",
        "type": "Buildalpha1LfsRepositoryStatusLfsConfigurationRepository!",
        "required": true
      },
      {
        "name": "repositoryId",
        "type": "UUID",
        "required": false,
        "description": "Immutable UUID owned by the LFS enrollment service."
      },
      {
        "name": "revision",
        "type": "Buildalpha1LfsRepositoryStatusLfsConfigurationRevision!",
        "required": true
      },
      {
        "name": "unlimited",
        "type": "Boolean!",
        "required": true,
        "description": "Whether .lfsconfig carries the repository credential."
      },
      {
        "name": "url",
        "type": "URL",
        "required": false,
        "description": "Repository endpoint on the AppMana LFS server."
      }
    ]
  },
  "Buildalpha1LfsRepositoryStatusLfsConfigurationRepository": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusLfsConfigurationRevision": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsBase": {
    "kind": "scalar",
    "description": "Verified ancestor the latest run checked from; earlier history was already verified."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsCommit": {
    "kind": "scalar",
    "description": "Branch head of the latest objects run."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsEndpoint": {
    "kind": "scalar",
    "description": "Endpoint the objects are checked on, without credentials."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsHistoryMissingNewest": {
    "kind": "scalar",
    "description": "Newest commit that adds a pointer to a history-only missing object."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsHistoryMissingOldest": {
    "kind": "scalar",
    "description": "Oldest commit that adds a pointer to a history-only missing object."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsInput": {
    "kind": "input",
    "description": "Whether the endpoint serves every LFS object a build of the tracked commit fetches, and the branch history objects it lacks, from the operator's objects runs.",
    "fields": [
      {
        "name": "attempt",
        "type": "PositiveInt",
        "required": false
      },
      {
        "name": "base",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsBase",
        "required": false,
        "description": "Verified ancestor the latest run checked from; earlier history was already verified."
      },
      {
        "name": "bytes",
        "type": "NonNegativeInt",
        "required": false,
        "description": "Total size in bytes of the LFS objects referenced by the tracked branch."
      },
      {
        "name": "commit",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsCommit",
        "required": false,
        "description": "Branch head of the latest objects run."
      },
      {
        "name": "completedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "endpoint",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsEndpoint",
        "required": false,
        "description": "Endpoint the objects are checked on, without credentials."
      },
      {
        "name": "historyMissing",
        "type": "NonNegativeInt",
        "required": false,
        "description": "Objects only older history references that no endpoint has; a build of the tracked commit fetches none of them, so they never block Ready."
      },
      {
        "name": "historyMissingNewest",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsHistoryMissingNewest",
        "required": false,
        "description": "Newest commit that adds a pointer to a history-only missing object."
      },
      {
        "name": "historyMissingOldest",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsHistoryMissingOldest",
        "required": false,
        "description": "Oldest commit that adds a pointer to a history-only missing object."
      },
      {
        "name": "message",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsMessage",
        "required": false
      },
      {
        "name": "missing",
        "type": "NonNegativeInt",
        "required": false
      },
      {
        "name": "missingOids",
        "type": "[Buildalpha1LfsRepositoryStatusLfsObjectsMissingOidsItems]",
        "required": false
      },
      {
        "name": "objects",
        "type": "NonNegativeInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsPhase",
        "required": false
      },
      {
        "name": "relocated",
        "type": "NonNegativeInt",
        "required": false
      },
      {
        "name": "run",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsRun",
        "required": false,
        "description": "Latest objects PipelineRun, in the workspace's build namespace."
      },
      {
        "name": "runSource",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsRunSource",
        "required": false,
        "description": "Source endpoint of the latest run."
      },
      {
        "name": "source",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsSource",
        "required": false,
        "description": "Previous endpoint objects are copied from when the endpoint lacks them."
      },
      {
        "name": "startedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "verifiedCommit",
        "type": "Buildalpha1LfsRepositoryStatusLfsObjectsVerifiedCommit",
        "required": false,
        "description": "Commit through which every object is fetchable from the endpoint."
      }
    ]
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsMissingOidsItems": {
    "kind": "scalar"
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Running"
      },
      {
        "name": "Queued"
      },
      {
        "name": "Verified"
      },
      {
        "name": "Missing"
      },
      {
        "name": "Failed"
      },
      {
        "name": "Blocked"
      }
    ]
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsRun": {
    "kind": "scalar",
    "description": "Latest objects PipelineRun, in the workspace's build namespace."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsRunSource": {
    "kind": "scalar",
    "description": "Source endpoint of the latest run."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsSource": {
    "kind": "scalar",
    "description": "Previous endpoint objects are copied from when the endpoint lacks them."
  },
  "Buildalpha1LfsRepositoryStatusLfsObjectsVerifiedCommit": {
    "kind": "scalar",
    "description": "Commit through which every object is fetchable from the endpoint."
  },
  "Buildalpha1LfsRepositoryStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Reconciling"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1MigrationSpecEngine": {
    "kind": "enum",
    "description": "Kubernetes: a migration registered in the operator image. Flyway: the migration chart's schema run.",
    "values": [
      {
        "name": "Kubernetes"
      },
      {
        "name": "Flyway"
      }
    ]
  },
  "Buildalpha1MigrationSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "dataVersion",
        "type": "PositiveInt",
        "required": false,
        "description": "The data version the operator image must register for this migration."
      },
      {
        "name": "engine",
        "type": "Buildalpha1MigrationSpecEngine",
        "required": false
      },
      {
        "name": "migration",
        "type": "Buildalpha1MigrationSpecMigration!",
        "required": true
      },
      {
        "name": "mode",
        "type": "Buildalpha1MigrationSpecMode!",
        "required": true
      },
      {
        "name": "reason",
        "type": "Buildalpha1MigrationSpecReason",
        "required": false,
        "description": "Why this run exists, for the history."
      }
    ]
  },
  "Buildalpha1MigrationSpecMigration": {
    "kind": "scalar"
  },
  "Buildalpha1MigrationSpecMode": {
    "kind": "enum",
    "description": "Plan reads, dry-runs and records what would change; Apply changes it.",
    "values": [
      {
        "name": "Plan"
      },
      {
        "name": "Apply"
      }
    ]
  },
  "Buildalpha1MigrationSpecReason": {
    "kind": "scalar",
    "description": "Why this run exists, for the history."
  },
  "Buildalpha1MigrationStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "message",
        "type": "String",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "String",
        "required": false
      },
      {
        "name": "status",
        "type": "Buildalpha1MigrationStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1MigrationStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1MigrationStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "completedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1MigrationStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "dataVersion",
        "type": "Int",
        "required": false
      },
      {
        "name": "description",
        "type": "String",
        "required": false
      },
      {
        "name": "image",
        "type": "String",
        "required": false,
        "description": "The digest-pinned image the run executed."
      },
      {
        "name": "job",
        "type": "String",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "ledger",
        "type": "Buildalpha1MigrationStatusLedgerInput",
        "required": false
      },
      {
        "name": "message",
        "type": "String",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1MigrationStatusPhase",
        "required": false
      },
      {
        "name": "progress",
        "type": "Buildalpha1MigrationStatusProgressInput",
        "required": false
      },
      {
        "name": "schemaVersion",
        "type": "Buildalpha1MigrationStatusSchemaVersionInput",
        "required": false
      },
      {
        "name": "scope",
        "type": "[Buildalpha1MigrationStatusScopeItemsInput]",
        "required": false,
        "description": "The resources this run may change. While it is Pending or Running, users' writes to them are refused."
      },
      {
        "name": "startedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "title",
        "type": "String",
        "required": false
      }
    ]
  },
  "Buildalpha1MigrationStatusLedgerInput": {
    "kind": "input",
    "description": "The ConfigMap listing every object the run touched, with the inverse patch that undoes each change.",
    "fields": [
      {
        "name": "configMap",
        "type": "String",
        "required": false
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false
      }
    ]
  },
  "Buildalpha1MigrationStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Running"
      },
      {
        "name": "Succeeded"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1MigrationStatusProgressInput": {
    "kind": "input",
    "fields": [
      {
        "name": "changed",
        "type": "Int",
        "required": false
      },
      {
        "name": "failed",
        "type": "Int",
        "required": false
      },
      {
        "name": "processed",
        "type": "Int",
        "required": false
      },
      {
        "name": "total",
        "type": "Int",
        "required": false
      },
      {
        "name": "unchanged",
        "type": "Int",
        "required": false
      }
    ]
  },
  "Buildalpha1MigrationStatusSchemaVersionInput": {
    "kind": "input",
    "description": "Flyway only: the schema version before and after the run.",
    "fields": [
      {
        "name": "from",
        "type": "String",
        "required": false
      },
      {
        "name": "to",
        "type": "String",
        "required": false
      }
    ]
  },
  "Buildalpha1MigrationStatusScopeItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "group",
        "type": "String!",
        "required": true
      },
      {
        "name": "resource",
        "type": "String!",
        "required": true
      }
    ]
  },
  "Buildalpha1ModerationRequestSpecCapability": {
    "kind": "enum",
    "values": [
      {
        "name": "script_execution"
      },
      {
        "name": "public_visibility"
      }
    ]
  },
  "Buildalpha1ModerationRequestSpecDeploymentRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ModerationRequestSpecDeploymentRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ModerationRequestSpecDeploymentRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ModerationRequestSpecDeploymentRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecDeploymentRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecImageDigest": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "capability",
        "type": "Buildalpha1ModerationRequestSpecCapability!",
        "required": true
      },
      {
        "name": "deploymentRef",
        "type": "Buildalpha1ModerationRequestSpecDeploymentRefInput",
        "required": false
      },
      {
        "name": "imageDigest",
        "type": "Buildalpha1ModerationRequestSpecImageDigest!",
        "required": true
      },
      {
        "name": "projectRef",
        "type": "Buildalpha1ModerationRequestSpecProjectRefInput",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ModerationRequestSpecReason!",
        "required": true
      },
      {
        "name": "requestedBy",
        "type": "Buildalpha1ModerationRequestSpecRequestedBy!",
        "required": true
      },
      {
        "name": "supersedesUid",
        "type": "Buildalpha1ModerationRequestSpecSupersedesUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ModerationRequestSpecProjectRefInput": {
    "kind": "input",
    "description": "A WebGL project; imageDigest is the digest of the build its WebGL publication serves.",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ModerationRequestSpecProjectRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ModerationRequestSpecProjectRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ModerationRequestSpecProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecProjectRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecReason": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecRequestedBy": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestSpecSupersedesUid": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestStatusApplicationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "message",
        "type": "Buildalpha1ModerationRequestStatusApplicationMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "phase",
        "type": "Buildalpha1ModerationRequestStatusApplicationPhase!",
        "required": true
      }
    ]
  },
  "Buildalpha1ModerationRequestStatusApplicationMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestStatusApplicationPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Applied"
      },
      {
        "name": "Failed"
      }
    ]
  },
  "Buildalpha1ModerationRequestStatusDecisionInput": {
    "kind": "input",
    "fields": [
      {
        "name": "observedGeneration",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "outcome",
        "type": "Buildalpha1ModerationRequestStatusDecisionOutcome!",
        "required": true
      },
      {
        "name": "reason",
        "type": "Buildalpha1ModerationRequestStatusDecisionReason!",
        "required": true
      },
      {
        "name": "reviewer",
        "type": "Buildalpha1ModerationRequestStatusDecisionReviewer!",
        "required": true
      }
    ]
  },
  "Buildalpha1ModerationRequestStatusDecisionOutcome": {
    "kind": "enum",
    "values": [
      {
        "name": "Approved"
      },
      {
        "name": "Rejected"
      }
    ]
  },
  "Buildalpha1ModerationRequestStatusDecisionReason": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestStatusDecisionReviewer": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "application",
        "type": "Buildalpha1ModerationRequestStatusApplicationInput",
        "required": false
      },
      {
        "name": "decision",
        "type": "Buildalpha1ModerationRequestStatusDecisionInput",
        "required": false
      },
      {
        "name": "revocation",
        "type": "Buildalpha1ModerationRequestStatusRevocationInput",
        "required": false
      }
    ]
  },
  "Buildalpha1ModerationRequestStatusRevocationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "observedGeneration",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "reason",
        "type": "Buildalpha1ModerationRequestStatusRevocationReason!",
        "required": true
      },
      {
        "name": "reviewer",
        "type": "Buildalpha1ModerationRequestStatusRevocationReviewer!",
        "required": true
      }
    ]
  },
  "Buildalpha1ModerationRequestStatusRevocationReason": {
    "kind": "scalar"
  },
  "Buildalpha1ModerationRequestStatusRevocationReviewer": {
    "kind": "scalar"
  },
  "Buildalpha1PlayerOriginSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "workspaceRef",
        "type": "Buildalpha1PlayerOriginSpecWorkspaceRefInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1PlayerOriginSpecWorkspaceRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1PlayerOriginSpecWorkspaceRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1PlayerOriginSpecWorkspaceRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1PlayerOriginSpecWorkspaceRefName": {
    "kind": "scalar"
  },
  "Buildalpha1PlayerOriginSpecWorkspaceRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecArtifactIdentityCandidateArtifactId": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecArtifactIdentityInput": {
    "kind": "input",
    "fields": [
      {
        "name": "candidateArtifactId",
        "type": "Buildalpha1ProjectAdoptionSpecArtifactIdentityCandidateArtifactId!",
        "required": true
      },
      {
        "name": "legacyArtifactId",
        "type": "Buildalpha1ProjectAdoptionSpecArtifactIdentityLegacyArtifactId!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecArtifactIdentityLegacyArtifactId": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecCandidateRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectAdoptionSpecCandidateRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectAdoptionSpecCandidateRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectAdoptionSpecCandidateRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecCandidateRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecCandidateRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecCandidateRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecCanonicalPathsItems": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecContractsBuild": {
    "kind": "enum",
    "values": [
      {
        "name": "legacy_build_automation_v0"
      },
      {
        "name": "native_build_v1"
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecContractsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "build",
        "type": "Buildalpha1ProjectAdoptionSpecContractsBuild!",
        "required": true
      },
      {
        "name": "runtime",
        "type": "Buildalpha1ProjectAdoptionSpecContractsRuntime!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecContractsRuntime": {
    "kind": "enum",
    "values": [
      {
        "name": "legacy_windows_v1"
      },
      {
        "name": "multiplatform_v1"
      },
      {
        "name": "webgl_v1"
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactIdentity",
        "type": "Buildalpha1ProjectAdoptionSpecArtifactIdentityInput!",
        "required": true
      },
      {
        "name": "candidateRef",
        "type": "Buildalpha1ProjectAdoptionSpecCandidateRefInput!",
        "required": true
      },
      {
        "name": "canonicalPaths",
        "type": "[Buildalpha1ProjectAdoptionSpecCanonicalPathsItems]!",
        "required": true
      },
      {
        "name": "contracts",
        "type": "Buildalpha1ProjectAdoptionSpecContractsInput!",
        "required": true
      },
      {
        "name": "legacyRef",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseCluster": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cluster",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseCluster!",
        "required": true
      },
      {
        "name": "generation",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "name",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseNamespace!",
        "required": true
      },
      {
        "name": "resourceVersion",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseResourceVersion!",
        "required": true
      },
      {
        "name": "specSha256",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseSpecSha256!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseResourceVersion": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseSpecSha256": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "buildRelease",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefBuildReleaseInput!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefNamespace!",
        "required": true
      },
      {
        "name": "project",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefProject!",
        "required": true
      },
      {
        "name": "runtimeReleases",
        "type": "[Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsInput]!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefProject": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsCluster": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cluster",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsCluster!",
        "required": true
      },
      {
        "name": "generation",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "name",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsNamespace!",
        "required": true
      },
      {
        "name": "resourceVersion",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsResourceVersion!",
        "required": true
      },
      {
        "name": "specSha256",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsSpecSha256!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsResourceVersion": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsSpecSha256": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionSpecLegacyRefRuntimeReleasesItemsUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusCandidateArtifactRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectAdoptionStatusCandidateArtifactRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectAdoptionStatusCandidateArtifactRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionStatusCandidateArtifactRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusCandidateArtifactRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ProjectAdoptionStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ProjectAdoptionStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ProjectAdoptionStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ProjectAdoptionStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectAdoptionStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ProjectAdoptionStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusFailureMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "candidateArtifactRef",
        "type": "Buildalpha1ProjectAdoptionStatusCandidateArtifactRefInput",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1ProjectAdoptionStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "failureMessage",
        "type": "Buildalpha1ProjectAdoptionStatusFailureMessage",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "lastPromotionTime",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ProjectAdoptionStatusPhase",
        "required": false
      },
      {
        "name": "promotionReportHash",
        "type": "Buildalpha1ProjectAdoptionStatusPromotionReportHash",
        "required": false
      },
      {
        "name": "routeTarget",
        "type": "Buildalpha1ProjectAdoptionStatusRouteTarget",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectAdoptionStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "AwaitingRouteApproval"
      },
      {
        "name": "CandidateBuilding"
      },
      {
        "name": "CandidateReady"
      },
      {
        "name": "Captured"
      },
      {
        "name": "Failed"
      },
      {
        "name": "LegacyScaledDown"
      },
      {
        "name": "Promoted"
      },
      {
        "name": "RolledBack"
      },
      {
        "name": "RollingBack"
      }
    ]
  },
  "Buildalpha1ProjectAdoptionStatusPromotionReportHash": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectAdoptionStatusRouteTarget": {
    "kind": "enum",
    "values": [
      {
        "name": "candidate"
      },
      {
        "name": "legacy"
      }
    ]
  },
  "Buildalpha1ProjectTransferAcceptanceSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "accepted",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "transferRef",
        "type": "Buildalpha1ProjectTransferAcceptanceSpecTransferRefInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectTransferAcceptanceSpecTransferRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectTransferAcceptanceSpecTransferRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectTransferAcceptanceSpecTransferRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectTransferAcceptanceSpecTransferRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferAcceptanceSpecTransferRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferAcceptanceSpecTransferRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferAcceptanceSpecTransferRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferAcceptanceStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "conditions",
        "type": "[Buildalpha1ProjectTransferAcceptanceStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ProjectTransferAcceptanceStatusPhase",
        "required": false
      },
      {
        "name": "sourceAuthorized",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "targetAuthorized",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferAcceptanceStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Reconciling"
      }
    ]
  },
  "Buildalpha1ProjectTransferSpecArtifactPolicy": {
    "kind": "enum",
    "values": [
      {
        "name": "copy"
      },
      {
        "name": "reference"
      }
    ]
  },
  "Buildalpha1ProjectTransferSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactPolicy",
        "type": "Buildalpha1ProjectTransferSpecArtifactPolicy",
        "required": false
      },
      {
        "name": "preserveAliases",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "projectRef",
        "type": "Buildalpha1ProjectTransferSpecProjectRefInput!",
        "required": true
      },
      {
        "name": "targetNamespace",
        "type": "Buildalpha1ProjectTransferSpecTargetNamespace!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectTransferSpecProjectRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectTransferSpecProjectRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectTransferSpecProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferSpecTargetNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusAcceptanceRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectTransferStatusAcceptanceRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectTransferStatusAcceptanceRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectTransferStatusAcceptanceRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusAcceptanceRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusAcceptanceRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusAcceptanceRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1ProjectTransferStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1ProjectTransferStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ProjectTransferStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1ProjectTransferStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusFailureMessage": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "acceptanceRef",
        "type": "Buildalpha1ProjectTransferStatusAcceptanceRefInput",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1ProjectTransferStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "cutoverTime",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "failureMessage",
        "type": "Buildalpha1ProjectTransferStatusFailureMessage",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1ProjectTransferStatusPhase",
        "required": false
      },
      {
        "name": "routeRefs",
        "type": "[Buildalpha1ProjectTransferStatusRouteRefsItemsInput]",
        "required": false
      },
      {
        "name": "stagedRefs",
        "type": "[Buildalpha1ProjectTransferStatusStagedRefsItemsInput]",
        "required": false
      },
      {
        "name": "transferPhase",
        "type": "Buildalpha1ProjectTransferStatusTransferPhase",
        "required": false
      },
      {
        "name": "transferredProjectRef",
        "type": "Buildalpha1ProjectTransferStatusTransferredProjectRefInput",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Reconciling"
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusRouteRefsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectTransferStatusRouteRefsItemsName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectTransferStatusRouteRefsItemsUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusRouteRefsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusRouteRefsItemsUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusStagedRefsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "kind",
        "type": "Buildalpha1ProjectTransferStatusStagedRefsItemsKind!",
        "required": true
      },
      {
        "name": "name",
        "type": "Buildalpha1ProjectTransferStatusStagedRefsItemsName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectTransferStatusStagedRefsItemsNamespace!",
        "required": true
      },
      {
        "name": "resourceVersion",
        "type": "Buildalpha1ProjectTransferStatusStagedRefsItemsResourceVersion",
        "required": false
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectTransferStatusStagedRefsItemsUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusStagedRefsItemsKind": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusStagedRefsItemsName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusStagedRefsItemsNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusStagedRefsItemsResourceVersion": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusStagedRefsItemsUid": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusTransferPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Completed"
      },
      {
        "name": "CuttingOver"
      },
      {
        "name": "PendingAcceptance"
      },
      {
        "name": "RolledBack"
      },
      {
        "name": "RollingBack"
      },
      {
        "name": "Staging"
      },
      {
        "name": "WaitingForBuilds"
      },
      {
        "name": "WaitingForTarget"
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusTransferredProjectRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1ProjectTransferStatusTransferredProjectRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1ProjectTransferStatusTransferredProjectRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1ProjectTransferStatusTransferredProjectRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1ProjectTransferStatusTransferredProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusTransferredProjectRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1ProjectTransferStatusTransferredProjectRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1SignalingHostCredentialSpecDeploymentRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1SignalingHostCredentialSpecDeploymentRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1SignalingHostCredentialSpecDeploymentRefName": {
    "kind": "scalar"
  },
  "Buildalpha1SignalingHostCredentialSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "deploymentRef",
        "type": "Buildalpha1SignalingHostCredentialSpecDeploymentRefInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1SignalingHostCredentialStatusDeploymentRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false
      },
      {
        "name": "uid",
        "type": "String",
        "required": false
      }
    ]
  },
  "Buildalpha1SignalingHostCredentialStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactId",
        "type": "String",
        "required": false,
        "description": "The artifact ID the developer's host registers for (AppSettings:artifactId)."
      },
      {
        "name": "conditions",
        "type": "[JSON]",
        "required": false
      },
      {
        "name": "credential",
        "type": "String",
        "required": false,
        "description": "The host credential (APPMANA_SIGNALING_CREDENTIAL_FILE or AppSettings:signalingCredential)."
      },
      {
        "name": "credentialId",
        "type": "String",
        "required": false
      },
      {
        "name": "deploymentRef",
        "type": "Buildalpha1SignalingHostCredentialStatusDeploymentRefInput",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "Int",
        "required": false
      },
      {
        "name": "phase",
        "type": "String",
        "required": false
      },
      {
        "name": "signalingAddress",
        "type": "String",
        "required": false,
        "description": "The signaling address for AppSettings:targetUrl."
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingSpecAccountRef": {
    "kind": "scalar"
  },
  "Buildalpha1SourceCredentialBindingSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "accountRef",
        "type": "Buildalpha1SourceCredentialBindingSpecAccountRef!",
        "required": true
      },
      {
        "name": "provider",
        "type": "Buildalpha1SourceCredentialBindingSpecProvider!",
        "required": true
      },
      {
        "name": "repositoryScope",
        "type": "Buildalpha1SourceCredentialBindingSpecRepositoryScope",
        "required": false
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingSpecProvider": {
    "kind": "enum",
    "values": [
      {
        "name": "bitbucket"
      },
      {
        "name": "generic_git"
      },
      {
        "name": "github"
      },
      {
        "name": "gitlab"
      },
      {
        "name": "plastic"
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingSpecRepositoryScope": {
    "kind": "scalar"
  },
  "Buildalpha1SourceCredentialBindingStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1SourceCredentialBindingStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1SourceCredentialBindingStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1SourceCredentialBindingStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1SourceCredentialBindingStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1SourceCredentialBindingStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1SourceCredentialBindingStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1SourceCredentialBindingStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "authenticated",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1SourceCredentialBindingStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "expiresAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1SourceCredentialBindingStatusPhase",
        "required": false
      },
      {
        "name": "secretRef",
        "type": "Buildalpha1SourceCredentialBindingStatusSecretRefInput",
        "required": false
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Reconciling"
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingStatusSecretRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1SourceCredentialBindingStatusSecretRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1SourceCredentialBindingStatusSecretRefNamespace!",
        "required": true
      }
    ]
  },
  "Buildalpha1SourceCredentialBindingStatusSecretRefName": {
    "kind": "scalar"
  },
  "Buildalpha1SourceCredentialBindingStatusSecretRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecArtifactRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1StreamingDeploymentSpecArtifactRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecArtifactRefName": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecClusterTargetRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1StreamingDeploymentSpecClusterTargetRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecClusterTargetRefName": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecGraphicsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "linux",
        "type": "Buildalpha1StreamingDeploymentSpecGraphicsLinux",
        "required": false
      },
      {
        "name": "windows",
        "type": "Buildalpha1StreamingDeploymentSpecGraphicsWindows",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecGraphicsLinux": {
    "kind": "enum",
    "values": [
      {
        "name": "glcore"
      },
      {
        "name": "vulkan"
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecGraphicsWindows": {
    "kind": "enum",
    "values": [
      {
        "name": "direct3d11"
      },
      {
        "name": "direct3d12"
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "releasePolicy",
        "type": "Buildalpha1StreamingDeploymentSpecReleasePolicy",
        "required": false
      },
      {
        "name": "artifactRef",
        "type": "Buildalpha1StreamingDeploymentSpecArtifactRefInput",
        "required": false
      },
      {
        "name": "clusterTargetRef",
        "type": "Buildalpha1StreamingDeploymentSpecClusterTargetRefInput",
        "required": false
      },
      {
        "name": "graphics",
        "type": "Buildalpha1StreamingDeploymentSpecGraphicsInput!",
        "required": true
      },
      {
        "name": "jobWorkerCount",
        "type": "Int",
        "required": false,
        "description": "Optional Unity job-worker count for modern runtime artifacts. Omit to retain automatic selection. Validate memory and streaming performance before opting in."
      },
      {
        "name": "platforms",
        "type": "Buildalpha1StreamingDeploymentSpecPlatformsInput!",
        "required": true
      },
      {
        "name": "presentation",
        "type": "Buildalpha1StreamingDeploymentSpecPresentationInput",
        "required": false
      },
      {
        "name": "projectRef",
        "type": "Buildalpha1StreamingDeploymentSpecProjectRefInput!",
        "required": true
      },
      {
        "name": "resources",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesInput!",
        "required": true
      },
      {
        "name": "scaling",
        "type": "Buildalpha1StreamingDeploymentSpecScalingInput!",
        "required": true
      },
      {
        "name": "settings",
        "type": "Buildalpha1StreamingDeploymentSpecSettingsInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecPlatformsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "linux",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "windows",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecPresentationAnalyticsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "metaPixelIds",
        "type": "[Buildalpha1StreamingDeploymentSpecPresentationAnalyticsMetaPixelIdsItems]",
        "required": false
      },
      {
        "name": "tiktokPixelIds",
        "type": "[Buildalpha1StreamingDeploymentSpecPresentationAnalyticsTiktokPixelIdsItems]",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecPresentationAnalyticsMetaPixelIdsItems": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecPresentationAnalyticsTiktokPixelIdsItems": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecPresentationFallbackUrl": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecPresentationInput": {
    "kind": "input",
    "fields": [
      {
        "name": "analytics",
        "type": "Buildalpha1StreamingDeploymentSpecPresentationAnalyticsInput",
        "required": false
      },
      {
        "name": "fallbackUrl",
        "type": "Buildalpha1StreamingDeploymentSpecPresentationFallbackUrl",
        "required": false
      },
      {
        "name": "forcePortrait",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "metadata",
        "type": "JSON",
        "required": false
      },
      {
        "name": "playerMaxWidth",
        "type": "Buildalpha1StreamingDeploymentSpecPresentationPlayerMaxWidth",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecPresentationPlayerMaxWidth": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecProjectRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1StreamingDeploymentSpecProjectRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecProjectRefName": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecReleasePolicy": {
    "kind": "enum",
    "values": [
      {
        "name": "latest"
      },
      {
        "name": "pinned"
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecResourcesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "limits",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesLimitsInput",
        "required": false
      },
      {
        "name": "requested",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesRequestedInput!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecResourcesLimitsCpu": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecResourcesLimitsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesLimitsCpu",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy GPU VRAM limit in GiB; use gpuMemoryMiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "GPU VRAM limit in MiB."
      },
      {
        "name": "memory",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesLimitsMemory",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecResourcesLimitsMemory": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecResourcesRequestedCpu": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecResourcesRequestedInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesRequestedCpu!",
        "required": true
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy GPU VRAM budget in GiB; use gpuMemoryMiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "GPU VRAM budget in MiB."
      },
      {
        "name": "memory",
        "type": "Buildalpha1StreamingDeploymentSpecResourcesRequestedMemory!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecResourcesRequestedMemory": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentSpecScalingInput": {
    "kind": "input",
    "fields": [
      {
        "name": "idleSeconds",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxReplicas",
        "type": "Int",
        "required": false
      },
      {
        "name": "minReplicas",
        "type": "Int",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecSettingsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "allowLocalRelays",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "allowRemoteRelays",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "batchmodeResizableFrameLifetime",
        "type": "Int",
        "required": false
      },
      {
        "name": "batchmodeWarmupHeight",
        "type": "Int",
        "required": false
      },
      {
        "name": "batchmodeWarmupWidth",
        "type": "Int",
        "required": false
      },
      {
        "name": "cudaCheckpointOnIdle",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "h264RecoveryAnchorInterval",
        "type": "Int",
        "required": false
      },
      {
        "name": "ltrFrames",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxBitrate",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxEncodingDimension",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxPlayoutDelay",
        "type": "Int",
        "required": false
      },
      {
        "name": "minBitrate",
        "type": "Int",
        "required": false
      },
      {
        "name": "minPlayoutDelay",
        "type": "Int",
        "required": false
      },
      {
        "name": "nvEncoderP",
        "type": "Int",
        "required": false
      },
      {
        "name": "nvencHevc",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "osProcessParking",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "parkSettleSeconds",
        "type": "Int",
        "required": false
      },
      {
        "name": "parkVramWhenIdle",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "quitInsteadOfIdle",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "recordSessionVideo",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "relayOnly",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "sessionRecordingMaxMiB",
        "type": "Int",
        "required": false
      },
      {
        "name": "sessionRecordingMaxSeconds",
        "type": "Int",
        "required": false
      },
      {
        "name": "smoothPacketPacing",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "supportedProtocolsTcp",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "supportedProtocolsUdp",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "targetFrameRate",
        "type": "Int",
        "required": false
      },
      {
        "name": "targetUrl",
        "type": "Buildalpha1StreamingDeploymentSpecSettingsTargetUrl",
        "required": false
      },
      {
        "name": "traceSessionInputs",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "useFrameRateControl",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "useHardwareEncoder",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "useInputSystemMultiThreaded",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "vbvFrames",
        "type": "Int",
        "required": false
      },
      {
        "name": "webRtcPipelineDiagnostics",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentSpecSettingsTargetUrl": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusArtifactRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1StreamingDeploymentStatusArtifactRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusArtifactRefName": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1StreamingDeploymentStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1StreamingDeploymentStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1StreamingDeploymentStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1StreamingDeploymentStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusEffectiveResourcesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "String",
        "required": false
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy effective GPU VRAM budget in GiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "Effective GPU VRAM budget in MiB."
      },
      {
        "name": "memory",
        "type": "String",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "artifactRef",
        "type": "Buildalpha1StreamingDeploymentStatusArtifactRefInput",
        "required": false
      },
      {
        "name": "conditions",
        "type": "[Buildalpha1StreamingDeploymentStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "effectiveResources",
        "type": "Buildalpha1StreamingDeploymentStatusEffectiveResourcesInput",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1StreamingDeploymentStatusPhase",
        "required": false
      },
      {
        "name": "readyReplicas",
        "type": "Int",
        "required": false
      },
      {
        "name": "recordingIdentity",
        "type": "JSON",
        "required": false
      },
      {
        "name": "releaseRef",
        "type": "Buildalpha1StreamingDeploymentStatusReleaseRefInput",
        "required": false
      },
      {
        "name": "runtimeNamespace",
        "type": "Buildalpha1StreamingDeploymentStatusRuntimeNamespace",
        "required": false
      },
      {
        "name": "url",
        "type": "URL",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Reconciling"
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusReleaseRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1StreamingDeploymentStatusReleaseRefName!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "Buildalpha1StreamingDeploymentStatusReleaseRefNamespace!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1StreamingDeploymentStatusReleaseRefUid",
        "required": false
      }
    ]
  },
  "Buildalpha1StreamingDeploymentStatusReleaseRefName": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusReleaseRefNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusReleaseRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1StreamingDeploymentStatusRuntimeNamespace": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimSpecDisplayName": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimSpecExecutionClassRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1WorkspaceClaimSpecExecutionClassRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceClaimSpecExecutionClassRefName": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "displayName",
        "type": "Buildalpha1WorkspaceClaimSpecDisplayName!",
        "required": true
      },
      {
        "name": "executionClassRef",
        "type": "Buildalpha1WorkspaceClaimSpecExecutionClassRefInput!",
        "required": true
      },
      {
        "name": "principal",
        "type": "Buildalpha1WorkspaceClaimSpecPrincipal!",
        "required": true
      },
      {
        "name": "requester",
        "type": "Buildalpha1WorkspaceClaimSpecRequesterInput",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceClaimSpecPrincipal": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimSpecRequesterAttestation": {
    "kind": "scalar",
    "description": "A token the realm issued to the requester for the account attestation audience alone. The provisioner verifies it and records the result in status.requester."
  },
  "Buildalpha1WorkspaceClaimSpecRequesterInput": {
    "kind": "input",
    "description": "Who asks for the workspace.",
    "fields": [
      {
        "name": "attestation",
        "type": "Buildalpha1WorkspaceClaimSpecRequesterAttestation!",
        "required": true,
        "description": "A token the realm issued to the requester for the account attestation audience alone. The provisioner verifies it and records the result in status.requester."
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1WorkspaceClaimStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1WorkspaceClaimStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1WorkspaceClaimStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1WorkspaceClaimStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "conditions",
        "type": "[Buildalpha1WorkspaceClaimStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "moderation",
        "type": "Buildalpha1WorkspaceClaimStatusModerationInput",
        "required": false
      },
      {
        "name": "namespaces",
        "type": "Buildalpha1WorkspaceClaimStatusNamespacesInput",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1WorkspaceClaimStatusPhase",
        "required": false
      },
      {
        "name": "requester",
        "type": "Buildalpha1WorkspaceClaimStatusRequesterInput",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "observedGeneration",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "outcome",
        "type": "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsOutcome!",
        "required": true
      },
      {
        "name": "reason",
        "type": "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsReason!",
        "required": true
      },
      {
        "name": "reviewer",
        "type": "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsReviewer!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsOutcome": {
    "kind": "enum",
    "values": [
      {
        "name": "Approved"
      },
      {
        "name": "Rejected"
      },
      {
        "name": "Revoked"
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsReviewer": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusModerationInput": {
    "kind": "input",
    "description": "Moderator-owned. The latest decision decides whether the claim holds cluster resources.",
    "fields": [
      {
        "name": "decisions",
        "type": "[Buildalpha1WorkspaceClaimStatusModerationDecisionsItemsInput]",
        "required": false,
        "description": "Append-only; admission refuses rewriting or removing an entry."
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusNamespacesBuild": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusNamespacesControl": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusNamespacesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "build",
        "type": "Buildalpha1WorkspaceClaimStatusNamespacesBuild!",
        "required": true
      },
      {
        "name": "control",
        "type": "Buildalpha1WorkspaceClaimStatusNamespacesControl!",
        "required": true
      },
      {
        "name": "runtime",
        "type": "Buildalpha1WorkspaceClaimStatusNamespacesRuntime!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusNamespacesRuntime": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Reconciling"
      }
    ]
  },
  "Buildalpha1WorkspaceClaimStatusRequesterEmail": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceClaimStatusRequesterInput": {
    "kind": "input",
    "description": "Provisioner-owned: what the requester's attestation proved when the claim was filed.",
    "fields": [
      {
        "name": "accountCreatedAt",
        "type": "DateTime",
        "required": false
      },
      {
        "name": "email",
        "type": "Buildalpha1WorkspaceClaimStatusRequesterEmail",
        "required": false
      },
      {
        "name": "emailVerified",
        "type": "Boolean!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecAllowedBuildTargetsItems": {
    "kind": "enum",
    "values": [
      {
        "name": "linux"
      },
      {
        "name": "webgl"
      },
      {
        "name": "windows"
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecAllowedClusterTargetsItems": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecExecutionClassRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1WorkspaceEntitlementSpecExecutionClassRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecExecutionClassRefName": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecInput": {
    "kind": "input",
    "fields": [
      {
        "name": "allowedBuildTargets",
        "type": "[Buildalpha1WorkspaceEntitlementSpecAllowedBuildTargetsItems]!",
        "required": true
      },
      {
        "name": "allowedClusterTargets",
        "type": "[Buildalpha1WorkspaceEntitlementSpecAllowedClusterTargetsItems]!",
        "required": true
      },
      {
        "name": "executionClassRef",
        "type": "Buildalpha1WorkspaceEntitlementSpecExecutionClassRefInput!",
        "required": true
      },
      {
        "name": "limits",
        "type": "Buildalpha1WorkspaceEntitlementSpecLimitsInput!",
        "required": true
      },
      {
        "name": "overrides",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesInput",
        "required": false
      },
      {
        "name": "playerOriginRef",
        "type": "Buildalpha1WorkspaceEntitlementSpecPlayerOriginRefInput",
        "required": false
      },
      {
        "name": "runtimeAppSettings",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "scriptExecution",
        "type": "Buildalpha1WorkspaceEntitlementSpecScriptExecutionInput",
        "required": false
      },
      {
        "name": "sessionVideoRecording",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsAgentWorkspaceGroupsItems": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsAgentWorkspaceInput": {
    "kind": "input",
    "description": "Agent sandboxes for this workspace's subject, in a namespace of their own (<workspace>-sandbox). groups are nominated trees of the shared export.",
    "fields": [
      {
        "name": "enabled",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "groups",
        "type": "[Buildalpha1WorkspaceEntitlementSpecLimitsAgentWorkspaceGroupsItems]",
        "required": false
      },
      {
        "name": "maxSandboxes",
        "type": "Int",
        "required": false
      },
      {
        "name": "storage",
        "type": "Buildalpha1WorkspaceEntitlementSpecLimitsAgentWorkspaceStorage",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsAgentWorkspaceStorage": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "agentWorkspace",
        "type": "Buildalpha1WorkspaceEntitlementSpecLimitsAgentWorkspaceInput",
        "required": false
      },
      {
        "name": "maxConcurrentBuilds",
        "type": "Int!",
        "required": true
      },
      {
        "name": "maxDeployments",
        "type": "Int!",
        "required": true
      },
      {
        "name": "maxProjects",
        "type": "Int!",
        "required": true
      },
      {
        "name": "resources",
        "type": "Buildalpha1WorkspaceEntitlementSpecLimitsResourcesInput!",
        "required": true
      },
      {
        "name": "runtimeAppSettings",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "sessionVideoRecording",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsResourcesCpu": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsResourcesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1WorkspaceEntitlementSpecLimitsResourcesCpu",
        "required": false
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy GPU VRAM budget in GiB; use gpuMemoryMiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "GPU VRAM budget in MiB."
      },
      {
        "name": "memory",
        "type": "Buildalpha1WorkspaceEntitlementSpecLimitsResourcesMemory",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecLimitsResourcesMemory": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesAgentWorkspaceGroupsItems": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesAgentWorkspaceInput": {
    "kind": "input",
    "description": "Agent sandboxes for this workspace's subject, in a namespace of their own (<workspace>-sandbox). groups are nominated trees of the shared export.",
    "fields": [
      {
        "name": "enabled",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "groups",
        "type": "[Buildalpha1WorkspaceEntitlementSpecOverridesAgentWorkspaceGroupsItems]",
        "required": false
      },
      {
        "name": "maxSandboxes",
        "type": "Int",
        "required": false
      },
      {
        "name": "storage",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesAgentWorkspaceStorage",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesAgentWorkspaceStorage": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesExecutionClassRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesExecutionClassRefName!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesExecutionClassRefName": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesInput": {
    "kind": "input",
    "description": "Platform-administrator quota overrides for this workspace. Each value replaces the ExecutionClass default in limits and in the namespace ResourceQuotas; absent values keep the class default. executionClassRef moves the workspace to another class than the one its immutable claim requested.",
    "fields": [
      {
        "name": "agentWorkspace",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesAgentWorkspaceInput",
        "required": false
      },
      {
        "name": "executionClassRef",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesExecutionClassRefInput",
        "required": false
      },
      {
        "name": "maxConcurrentBuilds",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxDeployments",
        "type": "Int",
        "required": false
      },
      {
        "name": "maxProjects",
        "type": "Int",
        "required": false
      },
      {
        "name": "resources",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesResourcesInput",
        "required": false
      },
      {
        "name": "runtimeAppSettings",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "sessionVideoRecording",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesResourcesCpu": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesResourcesInput": {
    "kind": "input",
    "fields": [
      {
        "name": "cpu",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesResourcesCpu",
        "required": false
      },
      {
        "name": "gpuCount",
        "type": "Int",
        "required": false
      },
      {
        "name": "gpuMemoryGiB",
        "type": "Int",
        "required": false,
        "description": "Deprecated: legacy GPU VRAM budget in GiB; use gpuMemoryMiB."
      },
      {
        "name": "gpuMemoryMiB",
        "type": "Int",
        "required": false,
        "description": "GPU VRAM budget in MiB."
      },
      {
        "name": "memory",
        "type": "Buildalpha1WorkspaceEntitlementSpecOverridesResourcesMemory",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecOverridesResourcesMemory": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecPlayerOriginRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1WorkspaceEntitlementSpecPlayerOriginRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1WorkspaceEntitlementSpecPlayerOriginRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecPlayerOriginRefName": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecPlayerOriginRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecScriptExecutionInput": {
    "kind": "input",
    "fields": [
      {
        "name": "reviewRef",
        "type": "Buildalpha1WorkspaceEntitlementSpecScriptExecutionReviewRefInput!",
        "required": true
      },
      {
        "name": "trusted",
        "type": "Boolean!",
        "required": true
      },
      {
        "name": "workspaceUid",
        "type": "Buildalpha1WorkspaceEntitlementSpecScriptExecutionWorkspaceUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecScriptExecutionReviewRefInput": {
    "kind": "input",
    "fields": [
      {
        "name": "name",
        "type": "Buildalpha1WorkspaceEntitlementSpecScriptExecutionReviewRefName!",
        "required": true
      },
      {
        "name": "uid",
        "type": "Buildalpha1WorkspaceEntitlementSpecScriptExecutionReviewRefUid!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementSpecScriptExecutionReviewRefName": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecScriptExecutionReviewRefUid": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementSpecScriptExecutionWorkspaceUid": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementStatusConditionsItemsInput": {
    "kind": "input",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true
      },
      {
        "name": "message",
        "type": "Buildalpha1WorkspaceEntitlementStatusConditionsItemsMessage!",
        "required": true
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "reason",
        "type": "Buildalpha1WorkspaceEntitlementStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1WorkspaceEntitlementStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "Buildalpha1WorkspaceEntitlementStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementStatusConditionsItemsMessage": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementStatusConditionsItemsStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "False"
      },
      {
        "name": "True"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Buildalpha1WorkspaceEntitlementStatusInput": {
    "kind": "input",
    "fields": [
      {
        "name": "conditions",
        "type": "[Buildalpha1WorkspaceEntitlementStatusConditionsItemsInput]",
        "required": false
      },
      {
        "name": "enforced",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "kopf",
        "type": "JSON",
        "required": false
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "phase",
        "type": "Buildalpha1WorkspaceEntitlementStatusPhase",
        "required": false
      }
    ]
  },
  "Buildalpha1WorkspaceEntitlementStatusPhase": {
    "kind": "enum",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Ready"
      },
      {
        "name": "Reconciling"
      }
    ]
  },
  "BuildArtifactInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1BuildArtifactSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildArtifactStatusInput",
        "required": false
      }
    ]
  },
  "BuildArtifactSourceInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1BuildArtifactSourceSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildArtifactSourceStatusInput",
        "required": false
      }
    ]
  },
  "BuildAttachmentCondition": {
    "kind": "input",
    "description": "A condition to be used against `BuildAttachment` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "buildId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `buildId` field."
      },
      {
        "name": "fileName",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `fileName` field."
      },
      {
        "name": "fileSize",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `fileSize` field."
      }
    ]
  },
  "BuildAttachmentFilter": {
    "kind": "input",
    "description": "A filter to be used against `BuildAttachment` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "buildId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `buildId` field."
      },
      {
        "name": "fileName",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `fileName` field."
      },
      {
        "name": "fileSize",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `fileSize` field."
      },
      {
        "name": "buildByBuildId",
        "type": "BuildFilter",
        "required": false,
        "description": "Filter by the object’s `buildByBuildId` relation."
      },
      {
        "name": "and",
        "type": "[BuildAttachmentFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[BuildAttachmentFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "BuildAttachmentFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "BuildAttachmentsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `BuildAttachment`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "BUILD_ID_ASC"
      },
      {
        "name": "BUILD_ID_DESC"
      },
      {
        "name": "FILE_NAME_ASC"
      },
      {
        "name": "FILE_NAME_DESC"
      },
      {
        "name": "FILE_SIZE_ASC"
      },
      {
        "name": "FILE_SIZE_DESC"
      }
    ]
  },
  "BuildCondition": {
    "kind": "input",
    "description": "A condition to be used against `Build` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      },
      {
        "name": "startedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `startedAt` field."
      },
      {
        "name": "endedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `endedAt` field."
      },
      {
        "name": "status",
        "type": "BuildStatus",
        "required": false,
        "description": "Checks for equality with the object’s `status` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "progress",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `progress` field."
      }
    ]
  },
  "BuilderVersionInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "BuilderVersionSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "BuilderVersionStatusInput",
        "required": false
      }
    ]
  },
  "BuilderVersionSpecInput": {
    "kind": "input",
    "description": "BuilderVersionSpec",
    "fields": [
      {
        "name": "changeset",
        "type": "String",
        "required": false,
        "description": "Unity changeset hash from downloadUrl (e.g., a9779f353c9b for 6000.3.2f1). Auto-populated by unity-version-controller."
      },
      {
        "name": "package",
        "type": "String",
        "required": false,
        "description": "Unity package to install. For Windows - base or il2cpp. For Linux - space-separated modules (linux-il2cpp, windows-mono, webgl)"
      },
      {
        "name": "platform",
        "type": "BuilderVersionSpecPlatform",
        "required": false
      },
      {
        "name": "unityVersion",
        "type": "String!",
        "required": true,
        "description": "The full unity version string to target"
      },
      {
        "name": "windowsVersion",
        "type": "BuilderVersionSpecWindowsVersion",
        "required": false
      }
    ]
  },
  "BuilderVersionSpecPlatform": {
    "kind": "enum",
    "description": "Target platform for the builder",
    "values": [
      {
        "name": "windows"
      },
      {
        "name": "linux"
      }
    ]
  },
  "BuilderVersionSpecWindowsVersion": {
    "kind": "enum",
    "description": "Windows Server LTSC version to target",
    "values": [
      {
        "name": "ltsc2019"
      },
      {
        "name": "ltsc2022"
      },
      {
        "name": "ltsc2025"
      }
    ]
  },
  "BuilderVersionStatusInput": {
    "kind": "input",
    "description": "BuilderVersionStatus",
    "fields": [
      {
        "name": "currentImage",
        "type": "String",
        "required": false
      }
    ]
  },
  "BuildEventCondition": {
    "kind": "input",
    "description": "A condition to be used against `BuildEvent` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "buildId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `buildId` field."
      },
      {
        "name": "startedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `startedAt` field."
      },
      {
        "name": "endedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `endedAt` field."
      },
      {
        "name": "status",
        "type": "BuildStatus",
        "required": false,
        "description": "Checks for equality with the object’s `status` field."
      },
      {
        "name": "message",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `message` field."
      }
    ]
  },
  "BuildEventFilter": {
    "kind": "input",
    "description": "A filter to be used against `BuildEvent` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "buildId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `buildId` field."
      },
      {
        "name": "startedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `startedAt` field."
      },
      {
        "name": "endedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `endedAt` field."
      },
      {
        "name": "status",
        "type": "BuildStatusFilter",
        "required": false,
        "description": "Filter by the object’s `status` field."
      },
      {
        "name": "message",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `message` field."
      },
      {
        "name": "buildByBuildId",
        "type": "BuildFilter",
        "required": false,
        "description": "Filter by the object’s `buildByBuildId` relation."
      },
      {
        "name": "and",
        "type": "[BuildEventFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[BuildEventFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "BuildEventFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "BuildEventsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `BuildEvent`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "BUILD_ID_ASC"
      },
      {
        "name": "BUILD_ID_DESC"
      },
      {
        "name": "STARTED_AT_ASC"
      },
      {
        "name": "STARTED_AT_DESC"
      },
      {
        "name": "ENDED_AT_ASC"
      },
      {
        "name": "ENDED_AT_DESC"
      },
      {
        "name": "STATUS_ASC"
      },
      {
        "name": "STATUS_DESC"
      },
      {
        "name": "MESSAGE_ASC"
      },
      {
        "name": "MESSAGE_DESC"
      }
    ]
  },
  "BuildFilter": {
    "kind": "input",
    "description": "A filter to be used against `Build` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "startedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `startedAt` field."
      },
      {
        "name": "endedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `endedAt` field."
      },
      {
        "name": "status",
        "type": "BuildStatusFilter",
        "required": false,
        "description": "Filter by the object’s `status` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "progress",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `progress` field."
      },
      {
        "name": "buildAttachmentsByBuildId",
        "type": "BuildToManyBuildAttachmentFilter",
        "required": false,
        "description": "Filter by the object’s `buildAttachmentsByBuildId` relation."
      },
      {
        "name": "buildAttachmentsByBuildIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `buildAttachmentsByBuildId` exist."
      },
      {
        "name": "buildEventsByBuildId",
        "type": "BuildToManyBuildEventFilter",
        "required": false,
        "description": "Filter by the object’s `buildEventsByBuildId` relation."
      },
      {
        "name": "buildEventsByBuildIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `buildEventsByBuildId` exist."
      },
      {
        "name": "buildMessagesByBuildId",
        "type": "BuildToManyBuildMessageFilter",
        "required": false,
        "description": "Filter by the object’s `buildMessagesByBuildId` relation."
      },
      {
        "name": "buildMessagesByBuildIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `buildMessagesByBuildId` exist."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "and",
        "type": "[BuildFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[BuildFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "BuildFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "BuildMessageCondition": {
    "kind": "input",
    "description": "A condition to be used against `BuildMessage` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "buildId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `buildId` field."
      },
      {
        "name": "title",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `title` field."
      },
      {
        "name": "message",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `message` field."
      },
      {
        "name": "type",
        "type": "BuildMessageType",
        "required": false,
        "description": "Checks for equality with the object’s `type` field."
      }
    ]
  },
  "BuildMessageFilter": {
    "kind": "input",
    "description": "A filter to be used against `BuildMessage` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "buildId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `buildId` field."
      },
      {
        "name": "title",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `title` field."
      },
      {
        "name": "message",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `message` field."
      },
      {
        "name": "type",
        "type": "BuildMessageTypeFilter",
        "required": false,
        "description": "Filter by the object’s `type` field."
      },
      {
        "name": "buildByBuildId",
        "type": "BuildFilter",
        "required": false,
        "description": "Filter by the object’s `buildByBuildId` relation."
      },
      {
        "name": "and",
        "type": "[BuildMessageFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[BuildMessageFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "BuildMessageFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "BuildMessagesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `BuildMessage`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "BUILD_ID_ASC"
      },
      {
        "name": "BUILD_ID_DESC"
      },
      {
        "name": "TITLE_ASC"
      },
      {
        "name": "TITLE_DESC"
      },
      {
        "name": "MESSAGE_ASC"
      },
      {
        "name": "MESSAGE_DESC"
      },
      {
        "name": "TYPE_ASC"
      },
      {
        "name": "TYPE_DESC"
      }
    ]
  },
  "BuildMessageType": {
    "kind": "enum",
    "values": [
      {
        "name": "WARNING"
      },
      {
        "name": "ERROR"
      }
    ]
  },
  "BuildMessageTypeFilter": {
    "kind": "input",
    "description": "A filter to be used against BuildMessageType fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "BuildMessageType",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "BuildMessageType",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "BuildMessageType",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "BuildMessageType",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[BuildMessageType!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[BuildMessageType!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "BuildMessageType",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "BuildMessageType",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "BuildMessageType",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "BuildMessageType",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "BuildProjectInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1BuildProjectSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildProjectStatusInput",
        "required": false
      }
    ]
  },
  "BuildRequestInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1BuildRequestSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1BuildRequestStatusInput",
        "required": false
      }
    ]
  },
  "BuildsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Build`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      },
      {
        "name": "STARTED_AT_ASC"
      },
      {
        "name": "STARTED_AT_DESC"
      },
      {
        "name": "ENDED_AT_ASC"
      },
      {
        "name": "ENDED_AT_DESC"
      },
      {
        "name": "STATUS_ASC"
      },
      {
        "name": "STATUS_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "PROGRESS_ASC"
      },
      {
        "name": "PROGRESS_DESC"
      }
    ]
  },
  "BuildStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "IN_PROGRESS"
      },
      {
        "name": "FAILED"
      },
      {
        "name": "SUCCESS"
      }
    ]
  },
  "BuildStatusFilter": {
    "kind": "input",
    "description": "A filter to be used against BuildStatus fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "BuildStatus",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "BuildStatus",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "BuildStatus",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "BuildStatus",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[BuildStatus!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[BuildStatus!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "BuildStatus",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "BuildStatus",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "BuildStatus",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "BuildStatus",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "BuildToManyBuildAttachmentFilter": {
    "kind": "input",
    "description": "A filter to be used against many `BuildAttachment` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "BuildAttachmentFilter",
        "required": false,
        "description": "Every related `BuildAttachment` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "BuildAttachmentFilter",
        "required": false,
        "description": "Some related `BuildAttachment` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "BuildAttachmentFilter",
        "required": false,
        "description": "No related `BuildAttachment` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "BuildToManyBuildEventFilter": {
    "kind": "input",
    "description": "A filter to be used against many `BuildEvent` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "BuildEventFilter",
        "required": false,
        "description": "Every related `BuildEvent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "BuildEventFilter",
        "required": false,
        "description": "Some related `BuildEvent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "BuildEventFilter",
        "required": false,
        "description": "No related `BuildEvent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "BuildToManyBuildMessageFilter": {
    "kind": "input",
    "description": "A filter to be used against many `BuildMessage` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "BuildMessageFilter",
        "required": false,
        "description": "Every related `BuildMessage` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "BuildMessageFilter",
        "required": false,
        "description": "Some related `BuildMessage` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "BuildMessageFilter",
        "required": false,
        "description": "No related `BuildMessage` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ClusterTargetInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ClusterTargetSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ClusterTargetStatusInput",
        "required": false
      }
    ]
  },
  "CoordinationV1LeaseInput": {
    "kind": "input",
    "description": "Lease defines a lease concept.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "CoordinationV1LeaseSpecInput",
        "required": false
      }
    ]
  },
  "CoordinationV1LeaseSpecInput": {
    "kind": "input",
    "description": "LeaseSpec is a specification of a Lease.",
    "fields": [
      {
        "name": "acquireTime",
        "type": "DateTime",
        "required": false,
        "description": "MicroTime is version of Time with microsecond level precision."
      },
      {
        "name": "holderIdentity",
        "type": "String",
        "required": false,
        "description": "holderIdentity contains the identity of the holder of a current lease. If Coordinated Leader Election is used, the holder identity must be equal to the elected LeaseCandidate.metadata.name field."
      },
      {
        "name": "leaseDurationSeconds",
        "type": "Int",
        "required": false,
        "description": "leaseDurationSeconds is a duration that candidates for a lease need to wait to force acquire it. This is measured against the time of last observed renewTime."
      },
      {
        "name": "leaseTransitions",
        "type": "Int",
        "required": false,
        "description": "leaseTransitions is the number of transitions of a lease between holders."
      },
      {
        "name": "preferredHolder",
        "type": "String",
        "required": false,
        "description": "PreferredHolder signals to a lease holder that the lease has a more optimal holder and should be given up. This field can only be set if Strategy is also set."
      },
      {
        "name": "renewTime",
        "type": "DateTime",
        "required": false,
        "description": "MicroTime is version of Time with microsecond level precision."
      },
      {
        "name": "strategy",
        "type": "String",
        "required": false,
        "description": "Strategy indicates the strategy for picking the leader for coordinated leader election. If the field is not specified, there is no active coordination for this lease. (Alpha) Using this field requires the CoordinatedLeaderElection feature gate to be enabled."
      }
    ]
  },
  "CoreV1NamespaceConditionInput": {
    "kind": "input",
    "description": "NamespaceCondition contains details about state of namespace.",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime",
        "required": false,
        "description": "Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers."
      },
      {
        "name": "message",
        "type": "String",
        "required": false,
        "description": "Human-readable message indicating details about last transition."
      },
      {
        "name": "reason",
        "type": "String",
        "required": false,
        "description": "Unique, one-word, CamelCase reason for the condition's last transition."
      },
      {
        "name": "status",
        "type": "String!",
        "required": true,
        "description": "Status of the condition, one of True, False, Unknown."
      },
      {
        "name": "type",
        "type": "String!",
        "required": true,
        "description": "Type of namespace controller condition."
      }
    ]
  },
  "CoreV1NamespacedPersistentVolumeClaimSpecAccessModesItems": {
    "kind": "enum",
    "values": [
      {
        "name": "ReadOnlyMany"
      },
      {
        "name": "ReadWriteMany"
      },
      {
        "name": "ReadWriteOnce"
      },
      {
        "name": "ReadWriteOncePod"
      }
    ]
  },
  "CoreV1NamespacedPersistentVolumeClaimSpecVolumeMode": {
    "kind": "enum",
    "description": "volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec.\n\nPossible enum values:\n - `\"Block\"` means the volume will not be formatted with a filesystem and will remain a raw block device.\n - `\"Filesystem\"` means the volume will be or is formatted with a filesystem.",
    "values": [
      {
        "name": "Block"
      },
      {
        "name": "Filesystem"
      }
    ]
  },
  "CoreV1NamespacedPodSpecAffinityNodeAffinityPreferredDuringSchedulingIgnoredDuringExecutionItemsPreferenceMatchExpressionsItemsOperator": {
    "kind": "enum",
    "description": "Represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.\n\nPossible enum values:\n - `\"DoesNotExist\"`\n - `\"Exists\"`\n - `\"Gt\"`\n - `\"In\"`\n - `\"Lt\"`\n - `\"NotIn\"`",
    "values": [
      {
        "name": "DoesNotExist"
      },
      {
        "name": "Exists"
      },
      {
        "name": "Gt"
      },
      {
        "name": "In"
      },
      {
        "name": "Lt"
      },
      {
        "name": "NotIn"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsImagePullPolicy": {
    "kind": "enum",
    "description": "Image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n\nPossible enum values:\n - `\"Always\"` means that kubelet always attempts to pull the latest image. Container will fail If the pull fails.\n - `\"IfNotPresent\"` means that kubelet pulls if the image isn't present on disk. Container will fail if the image isn't present and the pull fails.\n - `\"Never\"` means that kubelet never pulls an image, but only uses a local image. Container will fail if the image isn't present",
    "values": [
      {
        "name": "Always"
      },
      {
        "name": "IfNotPresent"
      },
      {
        "name": "Never"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsLifecyclePostStartHttpGetScheme": {
    "kind": "enum",
    "description": "Scheme to use for connecting to the host. Defaults to HTTP.\n\nPossible enum values:\n - `\"HTTP\"` means that the scheme used will be http://\n - `\"HTTPS\"` means that the scheme used will be https://",
    "values": [
      {
        "name": "HTTP"
      },
      {
        "name": "HTTPS"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsLifecycleStopSignal": {
    "kind": "enum",
    "description": "StopSignal defines which signal will be sent to a container when it is being stopped. If not specified, the default is defined by the container runtime in use. StopSignal can only be set for Pods with a non-empty .spec.os.name\n\nPossible enum values:\n - `\"SIGABRT\"`\n - `\"SIGALRM\"`\n - `\"SIGBUS\"`\n - `\"SIGCHLD\"`\n - `\"SIGCLD\"`\n - `\"SIGCONT\"`\n - `\"SIGFPE\"`\n - `\"SIGHUP\"`\n - `\"SIGILL\"`\n - `\"SIGINT\"`\n - `\"SIGIO\"`\n - `\"SIGIOT\"`\n - `\"SIGKILL\"`\n - `\"SIGPIPE\"`\n - `\"SIGPOLL\"`\n - `\"SIGPROF\"`\n - `\"SIGPWR\"`\n - `\"SIGQUIT\"`\n - `\"SIGRTMAX\"`\n - `\"SIGRTMAX-1\"`\n - `\"SIGRTMAX-10\"`\n - `\"SIGRTMAX-11\"`\n - `\"SIGRTMAX-12\"`\n - `\"SIGRTMAX-13\"`\n - `\"SIGRTMAX-14\"`\n - `\"SIGRTMAX-2\"`\n - `\"SIGRTMAX-3\"`\n - `\"SIGRTMAX-4\"`\n - `\"SIGRTMAX-5\"`\n - `\"SIGRTMAX-6\"`\n - `\"SIGRTMAX-7\"`\n - `\"SIGRTMAX-8\"`\n - `\"SIGRTMAX-9\"`\n - `\"SIGRTMIN\"`\n - `\"SIGRTMIN+1\"`\n - `\"SIGRTMIN+10\"`\n - `\"SIGRTMIN+11\"`\n - `\"SIGRTMIN+12\"`\n - `\"SIGRTMIN+13\"`\n - `\"SIGRTMIN+14\"`\n - `\"SIGRTMIN+15\"`\n - `\"SIGRTMIN+2\"`\n - `\"SIGRTMIN+3\"`\n - `\"SIGRTMIN+4\"`\n - `\"SIGRTMIN+5\"`\n - `\"SIGRTMIN+6\"`\n - `\"SIGRTMIN+7\"`\n - `\"SIGRTMIN+8\"`\n - `\"SIGRTMIN+9\"`\n - `\"SIGSEGV\"`\n - `\"SIGSTKFLT\"`\n - `\"SIGSTOP\"`\n - `\"SIGSYS\"`\n - `\"SIGTERM\"`\n - `\"SIGTRAP\"`\n - `\"SIGTSTP\"`\n - `\"SIGTTIN\"`\n - `\"SIGTTOU\"`\n - `\"SIGURG\"`\n - `\"SIGUSR1\"`\n - `\"SIGUSR2\"`\n - `\"SIGVTALRM\"`\n - `\"SIGWINCH\"`\n - `\"SIGXCPU\"`\n - `\"SIGXFSZ\"`",
    "values": [
      {
        "name": "SIGABRT"
      },
      {
        "name": "SIGALRM"
      },
      {
        "name": "SIGBUS"
      },
      {
        "name": "SIGCHLD"
      },
      {
        "name": "SIGCLD"
      },
      {
        "name": "SIGCONT"
      },
      {
        "name": "SIGFPE"
      },
      {
        "name": "SIGHUP"
      },
      {
        "name": "SIGILL"
      },
      {
        "name": "SIGINT"
      },
      {
        "name": "SIGIO"
      },
      {
        "name": "SIGIOT"
      },
      {
        "name": "SIGKILL"
      },
      {
        "name": "SIGPIPE"
      },
      {
        "name": "SIGPOLL"
      },
      {
        "name": "SIGPROF"
      },
      {
        "name": "SIGPWR"
      },
      {
        "name": "SIGQUIT"
      },
      {
        "name": "SIGRTMAX"
      },
      {
        "name": "SIGRTMAX_1"
      },
      {
        "name": "SIGRTMAX_10"
      },
      {
        "name": "SIGRTMAX_11"
      },
      {
        "name": "SIGRTMAX_12"
      },
      {
        "name": "SIGRTMAX_13"
      },
      {
        "name": "SIGRTMAX_14"
      },
      {
        "name": "SIGRTMAX_2"
      },
      {
        "name": "SIGRTMAX_3"
      },
      {
        "name": "SIGRTMAX_4"
      },
      {
        "name": "SIGRTMAX_5"
      },
      {
        "name": "SIGRTMAX_6"
      },
      {
        "name": "SIGRTMAX_7"
      },
      {
        "name": "SIGRTMAX_8"
      },
      {
        "name": "SIGRTMAX_9"
      },
      {
        "name": "SIGRTMIN"
      },
      {
        "name": "SIGRTMIN_PLUS_1"
      },
      {
        "name": "SIGRTMIN_PLUS_10"
      },
      {
        "name": "SIGRTMIN_PLUS_11"
      },
      {
        "name": "SIGRTMIN_PLUS_12"
      },
      {
        "name": "SIGRTMIN_PLUS_13"
      },
      {
        "name": "SIGRTMIN_PLUS_14"
      },
      {
        "name": "SIGRTMIN_PLUS_15"
      },
      {
        "name": "SIGRTMIN_PLUS_2"
      },
      {
        "name": "SIGRTMIN_PLUS_3"
      },
      {
        "name": "SIGRTMIN_PLUS_4"
      },
      {
        "name": "SIGRTMIN_PLUS_5"
      },
      {
        "name": "SIGRTMIN_PLUS_6"
      },
      {
        "name": "SIGRTMIN_PLUS_7"
      },
      {
        "name": "SIGRTMIN_PLUS_8"
      },
      {
        "name": "SIGRTMIN_PLUS_9"
      },
      {
        "name": "SIGSEGV"
      },
      {
        "name": "SIGSTKFLT"
      },
      {
        "name": "SIGSTOP"
      },
      {
        "name": "SIGSYS"
      },
      {
        "name": "SIGTERM"
      },
      {
        "name": "SIGTRAP"
      },
      {
        "name": "SIGTSTP"
      },
      {
        "name": "SIGTTIN"
      },
      {
        "name": "SIGTTOU"
      },
      {
        "name": "SIGURG"
      },
      {
        "name": "SIGUSR1"
      },
      {
        "name": "SIGUSR2"
      },
      {
        "name": "SIGVTALRM"
      },
      {
        "name": "SIGWINCH"
      },
      {
        "name": "SIGXCPU"
      },
      {
        "name": "SIGXFSZ"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsPortsItemsProtocol": {
    "kind": "enum",
    "description": "Protocol for port. Must be UDP, TCP, or SCTP. Defaults to \"TCP\".\n\nPossible enum values:\n - `\"SCTP\"` is the SCTP protocol.\n - `\"TCP\"` is the TCP protocol.\n - `\"UDP\"` is the UDP protocol.",
    "values": [
      {
        "name": "SCTP"
      },
      {
        "name": "TCP"
      },
      {
        "name": "UDP"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsSecurityContextAppArmorProfileType": {
    "kind": "enum",
    "description": "type indicates which kind of AppArmor profile will be applied. Valid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.\n\nPossible enum values:\n - `\"Localhost\"` indicates that a profile pre-loaded on the node should be used.\n - `\"RuntimeDefault\"` indicates that the container runtime's default AppArmor profile should be used.\n - `\"Unconfined\"` indicates that no AppArmor profile should be enforced.",
    "values": [
      {
        "name": "Localhost"
      },
      {
        "name": "RuntimeDefault"
      },
      {
        "name": "Unconfined"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsSecurityContextProcMount": {
    "kind": "enum",
    "description": "procMount denotes the type of proc mount to use for the containers. The default value is Default which uses the container runtime defaults for readonly paths and masked paths. Note that this field cannot be set when spec.os.name is windows.\n\nPossible enum values:\n - `\"Default\"` uses the container runtime defaults for readonly and masked paths for /proc. Most container runtimes mask certain paths in /proc to avoid accidental security exposure of special devices or information.\n - `\"Unmasked\"` bypasses the default masking behavior of the container runtime and ensures the newly created /proc the container stays in tact with no modifications.",
    "values": [
      {
        "name": "Default"
      },
      {
        "name": "Unmasked"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsSecurityContextSeccompProfileType": {
    "kind": "enum",
    "description": "type indicates which kind of seccomp profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used. Unconfined - no profile should be applied.\n\nPossible enum values:\n - `\"Localhost\"` indicates a profile defined in a file on the node should be used. The file's location relative to <kubelet-root-dir>/seccomp.\n - `\"RuntimeDefault\"` represents the default container runtime seccomp profile.\n - `\"Unconfined\"` indicates no seccomp profile is applied (A.K.A. unconfined).",
    "values": [
      {
        "name": "Localhost"
      },
      {
        "name": "RuntimeDefault"
      },
      {
        "name": "Unconfined"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsTerminationMessagePolicy": {
    "kind": "enum",
    "description": "Indicate how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.\n\nPossible enum values:\n - `\"FallbackToLogsOnError\"` will read the most recent contents of the container logs for the container status message when the container exits with an error and the terminationMessagePath has no contents.\n - `\"File\"` is the default behavior and will set the container status message to the contents of the container's terminationMessagePath when the container exits.",
    "values": [
      {
        "name": "FallbackToLogsOnError"
      },
      {
        "name": "File_"
      }
    ]
  },
  "CoreV1NamespacedPodSpecContainersItemsVolumeMountsItemsMountPropagation": {
    "kind": "enum",
    "description": "mountPropagation determines how mounts are propagated from the host to container and the other way around. When not set, MountPropagationNone is used. This field is beta in 1.10. When RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified (which defaults to None).\n\nPossible enum values:\n - `\"Bidirectional\"` means that the volume in a container will receive new mounts from the host or other containers, and its own mounts will be propagated from the container to the host or other containers. Note that this mode is recursively applied to all mounts in the volume (\"rshared\" in Linux terminology).\n - `\"HostToContainer\"` means that the volume in a container will receive new mounts from the host or other containers, but filesystems mounted inside the container won't be propagated to the host or other containers. Note that this mode is recursively applied to all mounts in the volume (\"rslave\" in Linux terminology).\n - `\"None\"` means that the volume in a container will not receive new mounts from the host or other containers, and filesystems mounted inside the container won't be propagated to the host or other containers. Note that this mode corresponds to \"private\" in Linux terminology.",
    "values": [
      {
        "name": "Bidirectional"
      },
      {
        "name": "HostToContainer"
      },
      {
        "name": "None"
      }
    ]
  },
  "CoreV1NamespacedPodSpecDnsPolicy": {
    "kind": "enum",
    "description": "Set DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy. To have DNS options set along with hostNetwork, you have to specify DNS policy explicitly to 'ClusterFirstWithHostNet'.\n\nPossible enum values:\n - `\"ClusterFirst\"` indicates that the pod should use cluster DNS first unless hostNetwork is true, if it is available, then fall back on the default (as determined by kubelet) DNS settings.\n - `\"ClusterFirstWithHostNet\"` indicates that the pod should use cluster DNS first, if it is available, then fall back on the default (as determined by kubelet) DNS settings.\n - `\"Default\"` indicates that the pod should use the default (as determined by kubelet) DNS settings.\n - `\"None\"` indicates that the pod should use empty DNS settings. DNS parameters such as nameservers and search paths should be defined via DNSConfig.",
    "values": [
      {
        "name": "ClusterFirst"
      },
      {
        "name": "ClusterFirstWithHostNet"
      },
      {
        "name": "Default"
      },
      {
        "name": "None"
      }
    ]
  },
  "CoreV1NamespacedPodSpecEphemeralContainersItemsImagePullPolicy": {
    "kind": "enum",
    "description": "Image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n\nPossible enum values:\n - `\"Always\"` means that kubelet always attempts to pull the latest image. Container will fail If the pull fails.\n - `\"IfNotPresent\"` means that kubelet pulls if the image isn't present on disk. Container will fail if the image isn't present and the pull fails.\n - `\"Never\"` means that kubelet never pulls an image, but only uses a local image. Container will fail if the image isn't present",
    "values": [
      {
        "name": "Always"
      },
      {
        "name": "IfNotPresent"
      },
      {
        "name": "Never"
      }
    ]
  },
  "CoreV1NamespacedPodSpecEphemeralContainersItemsTerminationMessagePolicy": {
    "kind": "enum",
    "description": "Indicate how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.\n\nPossible enum values:\n - `\"FallbackToLogsOnError\"` will read the most recent contents of the container logs for the container status message when the container exits with an error and the terminationMessagePath has no contents.\n - `\"File\"` is the default behavior and will set the container status message to the contents of the container's terminationMessagePath when the container exits.",
    "values": [
      {
        "name": "FallbackToLogsOnError"
      },
      {
        "name": "File_"
      }
    ]
  },
  "CoreV1NamespacedPodSpecPreemptionPolicy": {
    "kind": "enum",
    "description": "PreemptionPolicy is the Policy for preempting pods with lower priority. One of Never, PreemptLowerPriority. Defaults to PreemptLowerPriority if unset.\n\nPossible enum values:\n - `\"Never\"` means that pod never preempts other pods with lower priority.\n - `\"PreemptLowerPriority\"` means that pod can preempt other pods with lower priority.",
    "values": [
      {
        "name": "Never"
      },
      {
        "name": "PreemptLowerPriority"
      }
    ]
  },
  "CoreV1NamespacedPodSpecRestartPolicy": {
    "kind": "enum",
    "description": "Restart policy for all containers within the pod. One of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted. Default to Always. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy\n\nPossible enum values:\n - `\"Always\"`\n - `\"Never\"`\n - `\"OnFailure\"`",
    "values": [
      {
        "name": "Always"
      },
      {
        "name": "Never"
      },
      {
        "name": "OnFailure"
      }
    ]
  },
  "CoreV1NamespacedPodSpecSecurityContextFsGroupChangePolicy": {
    "kind": "enum",
    "description": "fsGroupChangePolicy defines behavior of changing ownership and permission of the volume before being exposed inside Pod. This field will only apply to volume types which support fsGroup based ownership(and permissions). It will have no effect on ephemeral volume types such as: secret, configmaps and emptydir. Valid values are \"OnRootMismatch\" and \"Always\". If not specified, \"Always\" is used. Note that this field cannot be set when spec.os.name is windows.\n\nPossible enum values:\n - `\"Always\"` indicates that volume's ownership and permissions should always be changed whenever volume is mounted inside a Pod. This the default behavior.\n - `\"OnRootMismatch\"` indicates that volume's ownership and permissions will be changed only when permission and ownership of root directory does not match with expected permissions on the volume. This can help shorten the time it takes to change ownership and permissions of a volume.",
    "values": [
      {
        "name": "Always"
      },
      {
        "name": "OnRootMismatch"
      }
    ]
  },
  "CoreV1NamespacedPodSpecSecurityContextSupplementalGroupsPolicy": {
    "kind": "enum",
    "description": "Defines how supplemental groups of the first container processes are calculated. Valid values are \"Merge\" and \"Strict\". If not specified, \"Merge\" is used. (Alpha) Using the field requires the SupplementalGroupsPolicy feature gate to be enabled and the container runtime must implement support for this feature. Note that this field cannot be set when spec.os.name is windows.\n\nPossible enum values:\n - `\"Merge\"` means that the container's provided SupplementalGroups and FsGroup (specified in SecurityContext) will be merged with the primary user's groups as defined in the container image (in /etc/group).\n - `\"Strict\"` means that the container's provided SupplementalGroups and FsGroup (specified in SecurityContext) will be used instead of any groups defined in the container image.",
    "values": [
      {
        "name": "Merge"
      },
      {
        "name": "Strict"
      }
    ]
  },
  "CoreV1NamespacedPodSpecTolerationsItemsEffect": {
    "kind": "enum",
    "description": "Effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.\n\nPossible enum values:\n - `\"NoExecute\"` Evict any already-running pods that do not tolerate the taint. Currently enforced by NodeController.\n - `\"NoSchedule\"` Do not allow new pods to schedule onto the node unless they tolerate the taint, but allow all pods submitted to Kubelet without going through the scheduler to start, and allow all already-running pods to continue running. Enforced by the scheduler.\n - `\"PreferNoSchedule\"` Like TaintEffectNoSchedule, but the scheduler tries not to schedule new pods onto the node, rather than prohibiting new pods from scheduling onto the node entirely. Enforced by the scheduler.",
    "values": [
      {
        "name": "NoExecute"
      },
      {
        "name": "NoSchedule"
      },
      {
        "name": "PreferNoSchedule"
      }
    ]
  },
  "CoreV1NamespacedPodSpecTolerationsItemsOperator": {
    "kind": "enum",
    "description": "Operator represents a key's relationship to the value. Valid operators are Exists, Equal, Lt, and Gt. Defaults to Equal. Exists is equivalent to wildcard for value, so that a pod can tolerate all taints of a particular category. Lt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).\n\nPossible enum values:\n - `\"Equal\"`\n - `\"Exists\"`\n - `\"Gt\"`\n - `\"Lt\"`",
    "values": [
      {
        "name": "Equal"
      },
      {
        "name": "Exists"
      },
      {
        "name": "Gt"
      },
      {
        "name": "Lt"
      }
    ]
  },
  "CoreV1NamespacedPodSpecTopologySpreadConstraintsItemsNodeAffinityPolicy": {
    "kind": "enum",
    "description": "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector when calculating pod topology spread skew. Options are: - Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations. - Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.\n\nPossible enum values:\n - `\"Honor\"` means use this scheduling directive when calculating pod topology spread skew.\n - `\"Ignore\"` means ignore this scheduling directive when calculating pod topology spread skew.",
    "values": [
      {
        "name": "Honor"
      },
      {
        "name": "Ignore"
      }
    ]
  },
  "CoreV1NamespacedPodSpecTopologySpreadConstraintsItemsNodeTaintsPolicy": {
    "kind": "enum",
    "description": "NodeTaintsPolicy indicates how we will treat node taints when calculating pod topology spread skew. Options are: - Honor: nodes without taints, along with tainted nodes for which the incoming pod has a toleration, are included. - Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.\n\nPossible enum values:\n - `\"Honor\"` means use this scheduling directive when calculating pod topology spread skew.\n - `\"Ignore\"` means ignore this scheduling directive when calculating pod topology spread skew.",
    "values": [
      {
        "name": "Honor"
      },
      {
        "name": "Ignore"
      }
    ]
  },
  "CoreV1NamespacedPodSpecTopologySpreadConstraintsItemsWhenUnsatisfiable": {
    "kind": "enum",
    "description": "WhenUnsatisfiable indicates how to deal with a pod if it doesn't satisfy the spread constraint. - DoNotSchedule (default) tells the scheduler not to schedule it. - ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered \"Unsatisfiable\" for an incoming pod if and only if every possible node assignment for that pod would violate \"MaxSkew\" on some topology. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 3/1/1: | zone1 | zone2 | zone3 | | P P P |   P   |   P   | If WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled to zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies MaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler won't make it *more* imbalanced. It's a required field.\n\nPossible enum values:\n - `\"DoNotSchedule\"` instructs the scheduler not to schedule the pod when constraints are not satisfied.\n - `\"ScheduleAnyway\"` instructs the scheduler to schedule the pod even if constraints are not satisfied.",
    "values": [
      {
        "name": "DoNotSchedule"
      },
      {
        "name": "ScheduleAnyway"
      }
    ]
  },
  "CoreV1NamespacedPodSpecVolumesItemsAzureDiskCachingMode": {
    "kind": "enum",
    "description": "cachingMode is the Host Caching mode: None, Read Only, Read Write.\n\nPossible enum values:\n - `\"None\"`\n - `\"ReadOnly\"`\n - `\"ReadWrite\"`",
    "values": [
      {
        "name": "None"
      },
      {
        "name": "ReadOnly"
      },
      {
        "name": "ReadWrite"
      }
    ]
  },
  "CoreV1NamespacedPodSpecVolumesItemsAzureDiskKind": {
    "kind": "enum",
    "description": "kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared\n\nPossible enum values:\n - `\"Dedicated\"`\n - `\"Managed\"`\n - `\"Shared\"`",
    "values": [
      {
        "name": "Dedicated"
      },
      {
        "name": "Managed"
      },
      {
        "name": "Shared"
      }
    ]
  },
  "CoreV1NamespacedPodSpecVolumesItemsHostPathType": {
    "kind": "enum",
    "description": "type for HostPath Volume Defaults to \"\" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n\nPossible enum values:\n - `\"\"` For backwards compatible, leave it empty if unset\n - `\"BlockDevice\"` A block device must exist at the given path\n - `\"CharDevice\"` A character device must exist at the given path\n - `\"Directory\"` A directory must exist at the given path\n - `\"DirectoryOrCreate\"` If nothing exists at the given path, an empty directory will be created there as needed with file mode 0755, having the same group and ownership with Kubelet.\n - `\"File\"` A file must exist at the given path\n - `\"FileOrCreate\"` If nothing exists at the given path, an empty file will be created there as needed with file mode 0644, having the same group and ownership with Kubelet.\n - `\"Socket\"` A UNIX socket must exist at the given path",
    "values": [
      {
        "name": "_"
      },
      {
        "name": "BlockDevice"
      },
      {
        "name": "CharDevice"
      },
      {
        "name": "Directory"
      },
      {
        "name": "DirectoryOrCreate"
      },
      {
        "name": "File_"
      },
      {
        "name": "FileOrCreate"
      },
      {
        "name": "Socket"
      }
    ]
  },
  "CoreV1NamespacedPodSpecVolumesItemsImagePullPolicy": {
    "kind": "enum",
    "description": "Policy for pulling OCI objects. Possible values are: Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise.\n\nPossible enum values:\n - `\"Always\"` means that kubelet always attempts to pull the latest image. Container will fail If the pull fails.\n - `\"IfNotPresent\"` means that kubelet pulls if the image isn't present on disk. Container will fail if the image isn't present and the pull fails.\n - `\"Never\"` means that kubelet never pulls an image, but only uses a local image. Container will fail if the image isn't present",
    "values": [
      {
        "name": "Always"
      },
      {
        "name": "IfNotPresent"
      },
      {
        "name": "Never"
      }
    ]
  },
  "CoreV1NamespacedPodStatusContainerStatusesItemsStopSignal": {
    "kind": "enum",
    "description": "StopSignal reports the effective stop signal for this container\n\nPossible enum values:\n - `\"SIGABRT\"`\n - `\"SIGALRM\"`\n - `\"SIGBUS\"`\n - `\"SIGCHLD\"`\n - `\"SIGCLD\"`\n - `\"SIGCONT\"`\n - `\"SIGFPE\"`\n - `\"SIGHUP\"`\n - `\"SIGILL\"`\n - `\"SIGINT\"`\n - `\"SIGIO\"`\n - `\"SIGIOT\"`\n - `\"SIGKILL\"`\n - `\"SIGPIPE\"`\n - `\"SIGPOLL\"`\n - `\"SIGPROF\"`\n - `\"SIGPWR\"`\n - `\"SIGQUIT\"`\n - `\"SIGRTMAX\"`\n - `\"SIGRTMAX-1\"`\n - `\"SIGRTMAX-10\"`\n - `\"SIGRTMAX-11\"`\n - `\"SIGRTMAX-12\"`\n - `\"SIGRTMAX-13\"`\n - `\"SIGRTMAX-14\"`\n - `\"SIGRTMAX-2\"`\n - `\"SIGRTMAX-3\"`\n - `\"SIGRTMAX-4\"`\n - `\"SIGRTMAX-5\"`\n - `\"SIGRTMAX-6\"`\n - `\"SIGRTMAX-7\"`\n - `\"SIGRTMAX-8\"`\n - `\"SIGRTMAX-9\"`\n - `\"SIGRTMIN\"`\n - `\"SIGRTMIN+1\"`\n - `\"SIGRTMIN+10\"`\n - `\"SIGRTMIN+11\"`\n - `\"SIGRTMIN+12\"`\n - `\"SIGRTMIN+13\"`\n - `\"SIGRTMIN+14\"`\n - `\"SIGRTMIN+15\"`\n - `\"SIGRTMIN+2\"`\n - `\"SIGRTMIN+3\"`\n - `\"SIGRTMIN+4\"`\n - `\"SIGRTMIN+5\"`\n - `\"SIGRTMIN+6\"`\n - `\"SIGRTMIN+7\"`\n - `\"SIGRTMIN+8\"`\n - `\"SIGRTMIN+9\"`\n - `\"SIGSEGV\"`\n - `\"SIGSTKFLT\"`\n - `\"SIGSTOP\"`\n - `\"SIGSYS\"`\n - `\"SIGTERM\"`\n - `\"SIGTRAP\"`\n - `\"SIGTSTP\"`\n - `\"SIGTTIN\"`\n - `\"SIGTTOU\"`\n - `\"SIGURG\"`\n - `\"SIGUSR1\"`\n - `\"SIGUSR2\"`\n - `\"SIGVTALRM\"`\n - `\"SIGWINCH\"`\n - `\"SIGXCPU\"`\n - `\"SIGXFSZ\"`",
    "values": [
      {
        "name": "SIGABRT"
      },
      {
        "name": "SIGALRM"
      },
      {
        "name": "SIGBUS"
      },
      {
        "name": "SIGCHLD"
      },
      {
        "name": "SIGCLD"
      },
      {
        "name": "SIGCONT"
      },
      {
        "name": "SIGFPE"
      },
      {
        "name": "SIGHUP"
      },
      {
        "name": "SIGILL"
      },
      {
        "name": "SIGINT"
      },
      {
        "name": "SIGIO"
      },
      {
        "name": "SIGIOT"
      },
      {
        "name": "SIGKILL"
      },
      {
        "name": "SIGPIPE"
      },
      {
        "name": "SIGPOLL"
      },
      {
        "name": "SIGPROF"
      },
      {
        "name": "SIGPWR"
      },
      {
        "name": "SIGQUIT"
      },
      {
        "name": "SIGRTMAX"
      },
      {
        "name": "SIGRTMAX_1"
      },
      {
        "name": "SIGRTMAX_10"
      },
      {
        "name": "SIGRTMAX_11"
      },
      {
        "name": "SIGRTMAX_12"
      },
      {
        "name": "SIGRTMAX_13"
      },
      {
        "name": "SIGRTMAX_14"
      },
      {
        "name": "SIGRTMAX_2"
      },
      {
        "name": "SIGRTMAX_3"
      },
      {
        "name": "SIGRTMAX_4"
      },
      {
        "name": "SIGRTMAX_5"
      },
      {
        "name": "SIGRTMAX_6"
      },
      {
        "name": "SIGRTMAX_7"
      },
      {
        "name": "SIGRTMAX_8"
      },
      {
        "name": "SIGRTMAX_9"
      },
      {
        "name": "SIGRTMIN"
      },
      {
        "name": "SIGRTMIN_PLUS_1"
      },
      {
        "name": "SIGRTMIN_PLUS_10"
      },
      {
        "name": "SIGRTMIN_PLUS_11"
      },
      {
        "name": "SIGRTMIN_PLUS_12"
      },
      {
        "name": "SIGRTMIN_PLUS_13"
      },
      {
        "name": "SIGRTMIN_PLUS_14"
      },
      {
        "name": "SIGRTMIN_PLUS_15"
      },
      {
        "name": "SIGRTMIN_PLUS_2"
      },
      {
        "name": "SIGRTMIN_PLUS_3"
      },
      {
        "name": "SIGRTMIN_PLUS_4"
      },
      {
        "name": "SIGRTMIN_PLUS_5"
      },
      {
        "name": "SIGRTMIN_PLUS_6"
      },
      {
        "name": "SIGRTMIN_PLUS_7"
      },
      {
        "name": "SIGRTMIN_PLUS_8"
      },
      {
        "name": "SIGRTMIN_PLUS_9"
      },
      {
        "name": "SIGSEGV"
      },
      {
        "name": "SIGSTKFLT"
      },
      {
        "name": "SIGSTOP"
      },
      {
        "name": "SIGSYS"
      },
      {
        "name": "SIGTERM"
      },
      {
        "name": "SIGTRAP"
      },
      {
        "name": "SIGTSTP"
      },
      {
        "name": "SIGTTIN"
      },
      {
        "name": "SIGTTOU"
      },
      {
        "name": "SIGURG"
      },
      {
        "name": "SIGUSR1"
      },
      {
        "name": "SIGUSR2"
      },
      {
        "name": "SIGVTALRM"
      },
      {
        "name": "SIGWINCH"
      },
      {
        "name": "SIGXCPU"
      },
      {
        "name": "SIGXFSZ"
      }
    ]
  },
  "CoreV1NamespacedPodStatusPhase": {
    "kind": "enum",
    "description": "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle. The conditions array, the reason and message fields, and the individual container status arrays contain more detail about the pod's status. There are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the container images has not been created. This includes time before being scheduled as well as time spent downloading images over the network, which could take a while. Running: The pod has been bound to a node, and all of the containers have been created. At least one container is still running, or is in the process of starting or restarting. Succeeded: All containers in the pod have terminated in success, and will not be restarted. Failed: All containers in the pod have terminated, and at least one container has terminated in failure. The container either exited with non-zero status or was terminated by the system. Unknown: For some reason the state of the pod could not be obtained, typically due to an error in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase\n\nPossible enum values:\n - `\"Failed\"` means that all containers in the pod have terminated, and at least one container has terminated in a failure (exited with a non-zero exit code or was stopped by the system).\n - `\"Pending\"` means the pod has been accepted by the system, but one or more of the containers has not been started. This includes time before being bound to a node, as well as time spent pulling images onto the host.\n - `\"Running\"` means the pod has been bound to a node and all of the containers have been started. At least one container is still running or is in the process of being restarted.\n - `\"Succeeded\"` means that all containers in the pod have voluntarily terminated with a container exit code of 0, and the system is not going to restart any of these containers.\n - `\"Unknown\"` means that for some reason the state of the pod could not be obtained, typically due to an error in communicating with the host of the pod. Deprecated: It isn't being set since 2015 (74da3b14b0c0f658b3bb8d2def5094686d0e9095)",
    "values": [
      {
        "name": "Failed"
      },
      {
        "name": "Pending"
      },
      {
        "name": "Running"
      },
      {
        "name": "Succeeded"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "CoreV1NamespacedPodStatusQosClass": {
    "kind": "enum",
    "description": "The Quality of Service (QOS) classification assigned to the pod based on resource requirements See PodQOSClass type for available QOS classes More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes\n\nPossible enum values:\n - `\"BestEffort\"` is the BestEffort qos class.\n - `\"Burstable\"` is the Burstable qos class.\n - `\"Guaranteed\"` is the Guaranteed qos class.",
    "values": [
      {
        "name": "BestEffort"
      },
      {
        "name": "Burstable"
      },
      {
        "name": "Guaranteed"
      }
    ]
  },
  "CoreV1NamespaceInput": {
    "kind": "input",
    "description": "Namespace provides a scope for Names. Use of multiple namespaces is optional.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "CoreV1NamespaceSpecInput",
        "required": false
      },
      {
        "name": "status",
        "type": "CoreV1NamespaceStatusInput",
        "required": false
      }
    ]
  },
  "CoreV1NamespaceSpecInput": {
    "kind": "input",
    "description": "NamespaceSpec describes the attributes on a Namespace.",
    "fields": [
      {
        "name": "finalizers",
        "type": "[String]",
        "required": false,
        "description": "Finalizers is an opaque list of values that must be empty to permanently remove object from storage. More info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/"
      }
    ]
  },
  "CoreV1NamespaceStatusInput": {
    "kind": "input",
    "description": "NamespaceStatus is information about the current status of a Namespace.",
    "fields": [
      {
        "name": "conditions",
        "type": "[CoreV1NamespaceConditionInput]",
        "required": false,
        "description": "Represents the latest available observations of a namespace's current state."
      },
      {
        "name": "phase",
        "type": "CoreV1NamespaceStatusPhase",
        "required": false
      }
    ]
  },
  "CoreV1NamespaceStatusPhase": {
    "kind": "enum",
    "description": "Phase is the current lifecycle phase of the namespace. More info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n\nPossible enum values:\n - `\"Active\"` means the namespace is available for use in the system\n - `\"Terminating\"` means the namespace is undergoing graceful termination",
    "values": [
      {
        "name": "Active"
      },
      {
        "name": "Terminating"
      }
    ]
  },
  "CoreV1NodeSpecTaintsItemsEffect": {
    "kind": "enum",
    "description": "Required. The effect of the taint on pods that do not tolerate the taint. Valid effects are NoSchedule, PreferNoSchedule and NoExecute.\n\nPossible enum values:\n - `\"NoExecute\"` Evict any already-running pods that do not tolerate the taint. Currently enforced by NodeController.\n - `\"NoSchedule\"` Do not allow new pods to schedule onto the node unless they tolerate the taint, but allow all pods submitted to Kubelet without going through the scheduler to start, and allow all already-running pods to continue running. Enforced by the scheduler.\n - `\"PreferNoSchedule\"` Like TaintEffectNoSchedule, but the scheduler tries not to schedule new pods onto the node, rather than prohibiting new pods from scheduling onto the node entirely. Enforced by the scheduler.",
    "values": [
      {
        "name": "NoExecute"
      },
      {
        "name": "NoSchedule"
      },
      {
        "name": "PreferNoSchedule"
      }
    ]
  },
  "CoreV1NodeStatusPhase": {
    "kind": "enum",
    "description": "NodePhase is the recently observed lifecycle phase of the node. More info: https://kubernetes.io/docs/concepts/nodes/node/#phase The field is never populated, and now is deprecated.\n\nPossible enum values:\n - `\"Pending\"` means the node has been created/added by the system, but not configured.\n - `\"Running\"` means the node has been configured and has Kubernetes components running.\n - `\"Terminated\"` means the node has been removed from the cluster.",
    "values": [
      {
        "name": "Pending"
      },
      {
        "name": "Running"
      },
      {
        "name": "Terminated"
      }
    ]
  },
  "CreateArtifactInfoInput": {
    "kind": "input",
    "description": "All input for the create `ArtifactInfo` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "artifactInfo",
        "type": "ArtifactInfoInput!",
        "required": true,
        "description": "The `ArtifactInfo` to be created by this mutation."
      }
    ]
  },
  "CreateFacebookInfoInput": {
    "kind": "input",
    "description": "All input for the create `FacebookInfo` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "facebookInfo",
        "type": "FacebookInfoInput!",
        "required": true,
        "description": "The `FacebookInfo` to be created by this mutation."
      }
    ]
  },
  "CreateRoleInput": {
    "kind": "input",
    "description": "All input for the create `Role` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "role",
        "type": "RoleInput!",
        "required": true,
        "description": "The `Role` to be created by this mutation."
      }
    ]
  },
  "CreateStripeInfoInput": {
    "kind": "input",
    "description": "All input for the create `StripeInfo` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "stripeInfo",
        "type": "StripeInfoInput!",
        "required": true,
        "description": "The `StripeInfo` to be created by this mutation."
      }
    ]
  },
  "CreativeCondition": {
    "kind": "input",
    "description": "A condition to be used against `Creative` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "description",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `description` field."
      },
      {
        "name": "lastOpened",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `lastOpened` field."
      },
      {
        "name": "thumbnail",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `thumbnail` field."
      },
      {
        "name": "archivedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `archivedAt` field."
      },
      {
        "name": "repositoryUrl",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `repositoryUrl` field."
      },
      {
        "name": "repositoryBranch",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `repositoryBranch` field."
      },
      {
        "name": "baseDirectory",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `baseDirectory` field."
      },
      {
        "name": "facebook1To1",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `facebook1To1` field."
      },
      {
        "name": "facebook191To1",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `facebook191To1` field."
      },
      {
        "name": "facebook16To9",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `facebook16To9` field."
      },
      {
        "name": "facebook9To16",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `facebook9To16` field."
      },
      {
        "name": "instagram1To1",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `instagram1To1` field."
      },
      {
        "name": "instagram9To16",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `instagram9To16` field."
      },
      {
        "name": "multiplayerStyle",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `multiplayerStyle` field."
      },
      {
        "name": "loadingExperience",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `loadingExperience` field."
      },
      {
        "name": "matchSize",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `matchSize` field."
      },
      {
        "name": "numTeams",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `numTeams` field."
      },
      {
        "name": "dynamicTeamSize",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `dynamicTeamSize` field."
      },
      {
        "name": "minTeamSize",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `minTeamSize` field."
      },
      {
        "name": "maxTeamSize",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `maxTeamSize` field."
      },
      {
        "name": "environmentVariables",
        "type": "[EnvironmentVariableInput]",
        "required": false,
        "description": "Checks for equality with the object’s `environmentVariables` field."
      },
      {
        "name": "public",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `public` field."
      }
    ]
  },
  "CreativeFeature": {
    "kind": "enum",
    "values": [
      {
        "name": "DYNAMIC_ADS"
      },
      {
        "name": "PERSONALIZE_ADS"
      },
      {
        "name": "USER_PERSISTENCE"
      },
      {
        "name": "MULTI_USER_INTERACTION"
      },
      {
        "name": "EMBEDDED_PLAYER"
      }
    ]
  },
  "CreativeFeatureFilter": {
    "kind": "input",
    "description": "A filter to be used against CreativeFeature fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "CreativeFeature",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "CreativeFeature",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "CreativeFeature",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "CreativeFeature",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[CreativeFeature!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[CreativeFeature!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "CreativeFeature",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "CreativeFeature",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "CreativeFeature",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "CreativeFeature",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "CreativeFilter": {
    "kind": "input",
    "description": "A filter to be used against `Creative` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "description",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `description` field."
      },
      {
        "name": "lastOpened",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `lastOpened` field."
      },
      {
        "name": "thumbnail",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `thumbnail` field."
      },
      {
        "name": "archivedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `archivedAt` field."
      },
      {
        "name": "repositoryUrl",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `repositoryUrl` field."
      },
      {
        "name": "repositoryBranch",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `repositoryBranch` field."
      },
      {
        "name": "baseDirectory",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `baseDirectory` field."
      },
      {
        "name": "facebook1To1",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `facebook1To1` field."
      },
      {
        "name": "facebook191To1",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `facebook191To1` field."
      },
      {
        "name": "facebook16To9",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `facebook16To9` field."
      },
      {
        "name": "facebook9To16",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `facebook9To16` field."
      },
      {
        "name": "instagram1To1",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `instagram1To1` field."
      },
      {
        "name": "instagram9To16",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `instagram9To16` field."
      },
      {
        "name": "multiplayerStyle",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `multiplayerStyle` field."
      },
      {
        "name": "loadingExperience",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `loadingExperience` field."
      },
      {
        "name": "matchSize",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `matchSize` field."
      },
      {
        "name": "numTeams",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `numTeams` field."
      },
      {
        "name": "dynamicTeamSize",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `dynamicTeamSize` field."
      },
      {
        "name": "minTeamSize",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `minTeamSize` field."
      },
      {
        "name": "maxTeamSize",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `maxTeamSize` field."
      },
      {
        "name": "public",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `public` field."
      },
      {
        "name": "buildsByCreativeId",
        "type": "CreativeToManyBuildFilter",
        "required": false,
        "description": "Filter by the object’s `buildsByCreativeId` relation."
      },
      {
        "name": "buildsByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `buildsByCreativeId` exist."
      },
      {
        "name": "budgetsByCreativeId",
        "type": "CreativeToManyBudgetFilter",
        "required": false,
        "description": "Filter by the object’s `budgetsByCreativeId` relation."
      },
      {
        "name": "budgetsByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `budgetsByCreativeId` exist."
      },
      {
        "name": "enabledFeaturesByCreativeId",
        "type": "CreativeToManyEnabledFeatureFilter",
        "required": false,
        "description": "Filter by the object’s `enabledFeaturesByCreativeId` relation."
      },
      {
        "name": "enabledFeaturesByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `enabledFeaturesByCreativeId` exist."
      },
      {
        "name": "generatedStillsByCreativeId",
        "type": "CreativeToManyGeneratedStillFilter",
        "required": false,
        "description": "Filter by the object’s `generatedStillsByCreativeId` relation."
      },
      {
        "name": "generatedStillsByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `generatedStillsByCreativeId` exist."
      },
      {
        "name": "sessionsByCreativeId",
        "type": "CreativeToManySessionFilter",
        "required": false,
        "description": "Filter by the object’s `sessionsByCreativeId` relation."
      },
      {
        "name": "sessionsByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `sessionsByCreativeId` exist."
      },
      {
        "name": "storageRecordsByCreativeId",
        "type": "CreativeToManyStorageRecordFilter",
        "required": false,
        "description": "Filter by the object’s `storageRecordsByCreativeId` relation."
      },
      {
        "name": "storageRecordsByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `storageRecordsByCreativeId` exist."
      },
      {
        "name": "targetingEventsByCreativeId",
        "type": "CreativeToManyTargetingEventFilter",
        "required": false,
        "description": "Filter by the object’s `targetingEventsByCreativeId` relation."
      },
      {
        "name": "targetingEventsByCreativeIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `targetingEventsByCreativeId` exist."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "and",
        "type": "[CreativeFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[CreativeFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "CreativeFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "CreativesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Creative`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "DESCRIPTION_ASC"
      },
      {
        "name": "DESCRIPTION_DESC"
      },
      {
        "name": "LAST_OPENED_ASC"
      },
      {
        "name": "LAST_OPENED_DESC"
      },
      {
        "name": "THUMBNAIL_ASC"
      },
      {
        "name": "THUMBNAIL_DESC"
      },
      {
        "name": "ARCHIVED_AT_ASC"
      },
      {
        "name": "ARCHIVED_AT_DESC"
      },
      {
        "name": "REPOSITORY_URL_ASC"
      },
      {
        "name": "REPOSITORY_URL_DESC"
      },
      {
        "name": "REPOSITORY_BRANCH_ASC"
      },
      {
        "name": "REPOSITORY_BRANCH_DESC"
      },
      {
        "name": "BASE_DIRECTORY_ASC"
      },
      {
        "name": "BASE_DIRECTORY_DESC"
      },
      {
        "name": "FACEBOOK1TO1_ASC"
      },
      {
        "name": "FACEBOOK1TO1_DESC"
      },
      {
        "name": "FACEBOOK191TO1_ASC"
      },
      {
        "name": "FACEBOOK191TO1_DESC"
      },
      {
        "name": "FACEBOOK16TO9_ASC"
      },
      {
        "name": "FACEBOOK16TO9_DESC"
      },
      {
        "name": "FACEBOOK9TO16_ASC"
      },
      {
        "name": "FACEBOOK9TO16_DESC"
      },
      {
        "name": "INSTAGRAM1TO1_ASC"
      },
      {
        "name": "INSTAGRAM1TO1_DESC"
      },
      {
        "name": "INSTAGRAM9TO16_ASC"
      },
      {
        "name": "INSTAGRAM9TO16_DESC"
      },
      {
        "name": "MULTIPLAYER_STYLE_ASC"
      },
      {
        "name": "MULTIPLAYER_STYLE_DESC"
      },
      {
        "name": "LOADING_EXPERIENCE_ASC"
      },
      {
        "name": "LOADING_EXPERIENCE_DESC"
      },
      {
        "name": "MATCH_SIZE_ASC"
      },
      {
        "name": "MATCH_SIZE_DESC"
      },
      {
        "name": "NUM_TEAMS_ASC"
      },
      {
        "name": "NUM_TEAMS_DESC"
      },
      {
        "name": "DYNAMIC_TEAM_SIZE_ASC"
      },
      {
        "name": "DYNAMIC_TEAM_SIZE_DESC"
      },
      {
        "name": "MIN_TEAM_SIZE_ASC"
      },
      {
        "name": "MIN_TEAM_SIZE_DESC"
      },
      {
        "name": "MAX_TEAM_SIZE_ASC"
      },
      {
        "name": "MAX_TEAM_SIZE_DESC"
      },
      {
        "name": "PUBLIC_ASC"
      },
      {
        "name": "PUBLIC_DESC"
      }
    ]
  },
  "CreativeToManyBudgetFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Budget` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "BudgetFilter",
        "required": false,
        "description": "Every related `Budget` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "BudgetFilter",
        "required": false,
        "description": "Some related `Budget` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "BudgetFilter",
        "required": false,
        "description": "No related `Budget` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CreativeToManyBuildFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Build` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "BuildFilter",
        "required": false,
        "description": "Every related `Build` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "BuildFilter",
        "required": false,
        "description": "Some related `Build` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "BuildFilter",
        "required": false,
        "description": "No related `Build` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CreativeToManyEnabledFeatureFilter": {
    "kind": "input",
    "description": "A filter to be used against many `EnabledFeature` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "EnabledFeatureFilter",
        "required": false,
        "description": "Every related `EnabledFeature` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "EnabledFeatureFilter",
        "required": false,
        "description": "Some related `EnabledFeature` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "EnabledFeatureFilter",
        "required": false,
        "description": "No related `EnabledFeature` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CreativeToManyGeneratedStillFilter": {
    "kind": "input",
    "description": "A filter to be used against many `GeneratedStill` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "Every related `GeneratedStill` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "Some related `GeneratedStill` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "No related `GeneratedStill` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CreativeToManySessionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Session` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "SessionFilter",
        "required": false,
        "description": "Every related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "SessionFilter",
        "required": false,
        "description": "Some related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "SessionFilter",
        "required": false,
        "description": "No related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CreativeToManyStorageRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against many `StorageRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "Every related `StorageRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "Some related `StorageRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "No related `StorageRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CreativeToManyTargetingEventFilter": {
    "kind": "input",
    "description": "A filter to be used against many `TargetingEvent` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "TargetingEventFilter",
        "required": false,
        "description": "Every related `TargetingEvent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "TargetingEventFilter",
        "required": false,
        "description": "Some related `TargetingEvent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "TargetingEventFilter",
        "required": false,
        "description": "No related `TargetingEvent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "CredentialCondition": {
    "kind": "input",
    "description": "A condition to be used against `Credential` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "type",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `type` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "createdDate",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `createdDate` field."
      },
      {
        "name": "userLabel",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userLabel` field."
      },
      {
        "name": "secretData",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `secretData` field."
      },
      {
        "name": "credentialData",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `credentialData` field."
      },
      {
        "name": "priority",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `priority` field."
      },
      {
        "name": "version",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `version` field."
      }
    ]
  },
  "CredentialFilter": {
    "kind": "input",
    "description": "A filter to be used against `Credential` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "salt",
        "type": "Base64EncodedBinaryFilter",
        "required": false,
        "description": "Filter by the object’s `salt` field."
      },
      {
        "name": "type",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `type` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "createdDate",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `createdDate` field."
      },
      {
        "name": "userLabel",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userLabel` field."
      },
      {
        "name": "secretData",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `secretData` field."
      },
      {
        "name": "credentialData",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `credentialData` field."
      },
      {
        "name": "priority",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `priority` field."
      },
      {
        "name": "version",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `version` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "userEntityByUserIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `userEntityByUserId` exists."
      },
      {
        "name": "and",
        "type": "[CredentialFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[CredentialFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "CredentialFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "CredentialsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Credential`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "TYPE_ASC"
      },
      {
        "name": "TYPE_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "CREATED_DATE_ASC"
      },
      {
        "name": "CREATED_DATE_DESC"
      },
      {
        "name": "USER_LABEL_ASC"
      },
      {
        "name": "USER_LABEL_DESC"
      },
      {
        "name": "SECRET_DATA_ASC"
      },
      {
        "name": "SECRET_DATA_DESC"
      },
      {
        "name": "CREDENTIAL_DATA_ASC"
      },
      {
        "name": "CREDENTIAL_DATA_DESC"
      },
      {
        "name": "PRIORITY_ASC"
      },
      {
        "name": "PRIORITY_DESC"
      },
      {
        "name": "VERSION_ASC"
      },
      {
        "name": "VERSION_DESC"
      }
    ]
  },
  "Cursor": {
    "kind": "scalar",
    "description": "A location in a connection that can be used for resuming pagination."
  },
  "CustomUrlCondition": {
    "kind": "input",
    "description": "A condition to be used against `CustomUrl` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "path",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `path` field."
      },
      {
        "name": "owner",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `owner` field."
      },
      {
        "name": "artifactId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `artifactId` field."
      }
    ]
  },
  "CustomUrlFilter": {
    "kind": "input",
    "description": "A filter to be used against `CustomUrl` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "path",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `path` field."
      },
      {
        "name": "owner",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `owner` field."
      },
      {
        "name": "artifactId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `artifactId` field."
      },
      {
        "name": "userEntityByOwner",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByOwner` relation."
      },
      {
        "name": "userEntityByOwnerExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `userEntityByOwner` exists."
      },
      {
        "name": "and",
        "type": "[CustomUrlFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[CustomUrlFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "CustomUrlFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "CustomUrlsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `CustomUrl`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "PATH_ASC"
      },
      {
        "name": "PATH_DESC"
      },
      {
        "name": "OWNER_ASC"
      },
      {
        "name": "OWNER_DESC"
      },
      {
        "name": "ARTIFACT_ID_ASC"
      },
      {
        "name": "ARTIFACT_ID_DESC"
      }
    ]
  },
  "Date": {
    "kind": "scalar",
    "description": "A calendar date in YYYY-MM-DD format."
  },
  "DateFilter": {
    "kind": "input",
    "description": "A filter to be used against Date fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Date",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Date",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Date",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Date",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Date!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Date!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "Date",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "Date",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "Date",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "Date",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "Datetime": {
    "kind": "scalar",
    "description": "A point in time as described by the [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) and, if it has a timezone, [RFC\n3339](https://datatracker.ietf.org/doc/html/rfc3339) standards. Input values\nthat do not conform to both ISO 8601 and RFC 3339 may be coerced, which may lead\nto unexpected results."
  },
  "DateTime": {
    "kind": "scalar",
    "description": "A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar."
  },
  "DatetimeFilter": {
    "kind": "input",
    "description": "A filter to be used against Datetime fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Datetime",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Datetime",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Datetime",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Datetime",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Datetime!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Datetime!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "Datetime",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "Datetime",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "Datetime",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "Datetime",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "DeleteRoleByIdInput": {
    "kind": "input",
    "description": "All input for the `deleteRoleById` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "id",
        "type": "BigInt!",
        "required": true
      }
    ]
  },
  "DeleteStripeInfoByUserIdInput": {
    "kind": "input",
    "description": "All input for the `deleteStripeInfoByUserId` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "userId",
        "type": "String!",
        "required": true
      }
    ]
  },
  "DevTektonV1PipelineRunInput": {
    "kind": "input",
    "description": "PipelineRun represents a single execution of a Pipeline. PipelineRuns are how\nthe graph of Tasks declared in a Pipeline are executed; they specify inputs\nto Pipelines such as parameter values and capture operational aspects of the\nTasks execution such as service account and tolerations. Creating a\nPipelineRun creates TaskRuns for Tasks in the referenced Pipeline.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "TektonDevV1NamespacedPipelineRunSpecInput",
        "required": false
      },
      {
        "name": "status",
        "type": "TektonDevV1NamespacedPipelineRunStatusInput",
        "required": false
      }
    ]
  },
  "EnabledFeatureCondition": {
    "kind": "input",
    "description": "A condition to be used against `EnabledFeature` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "feature",
        "type": "CreativeFeature",
        "required": false,
        "description": "Checks for equality with the object’s `feature` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      }
    ]
  },
  "EnabledFeatureFilter": {
    "kind": "input",
    "description": "A filter to be used against `EnabledFeature` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "feature",
        "type": "CreativeFeatureFilter",
        "required": false,
        "description": "Filter by the object’s `feature` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "and",
        "type": "[EnabledFeatureFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[EnabledFeatureFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "EnabledFeatureFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "EnabledFeaturesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `EnabledFeature`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "FEATURE_ASC"
      },
      {
        "name": "FEATURE_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      }
    ]
  },
  "EnvironmentVariableInput": {
    "kind": "input",
    "description": "An input for mutations affecting `EnvironmentVariable`",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false
      },
      {
        "name": "value",
        "type": "String",
        "required": false
      }
    ]
  },
  "ExecutionClassInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ExecutionClassSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ExecutionClassStatusInput",
        "required": false
      }
    ]
  },
  "FacebookInfoCondition": {
    "kind": "input",
    "description": "A condition to be used against `FacebookInfo` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "accessToken",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `accessToken` field."
      },
      {
        "name": "adsAccountId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `adsAccountId` field."
      },
      {
        "name": "invalid",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `invalid` field."
      }
    ]
  },
  "FacebookInfoFilter": {
    "kind": "input",
    "description": "A filter to be used against `FacebookInfo` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "accessToken",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `accessToken` field."
      },
      {
        "name": "adsAccountId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `adsAccountId` field."
      },
      {
        "name": "invalid",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `invalid` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[FacebookInfoFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[FacebookInfoFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "FacebookInfoFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "FacebookInfoInput": {
    "kind": "input",
    "description": "An input for mutations affecting `FacebookInfo`",
    "fields": [
      {
        "name": "userId",
        "type": "String!",
        "required": true
      },
      {
        "name": "accessToken",
        "type": "String",
        "required": false
      },
      {
        "name": "adsAccountId",
        "type": "String",
        "required": false
      },
      {
        "name": "invalid",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "FacebookInfoPatch": {
    "kind": "input",
    "description": "Represents an update to a `FacebookInfo`. Fields that are set will be updated.",
    "fields": [
      {
        "name": "userId",
        "type": "String",
        "required": false
      },
      {
        "name": "accessToken",
        "type": "String",
        "required": false
      },
      {
        "name": "adsAccountId",
        "type": "String",
        "required": false
      },
      {
        "name": "invalid",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "FacebookInfosOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `FacebookInfo`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "ACCESS_TOKEN_ASC"
      },
      {
        "name": "ACCESS_TOKEN_DESC"
      },
      {
        "name": "ADS_ACCOUNT_ID_ASC"
      },
      {
        "name": "ADS_ACCOUNT_ID_DESC"
      },
      {
        "name": "INVALID_ASC"
      },
      {
        "name": "INVALID_DESC"
      }
    ]
  },
  "FbAdFormat": {
    "kind": "enum",
    "values": [
      {
        "name": "AUDIENCE_NETWORK_INSTREAM_VIDEO"
      },
      {
        "name": "AUDIENCE_NETWORK_INSTREAM_VIDEO_MOBILE"
      },
      {
        "name": "AUDIENCE_NETWORK_OUTSTREAM_VIDEO"
      },
      {
        "name": "AUDIENCE_NETWORK_REWARDED_VIDEO"
      },
      {
        "name": "BIZ_DISCO_FEED_MOBILE"
      },
      {
        "name": "DESKTOP_FEED_STANDARD"
      },
      {
        "name": "FACEBOOK_REELS_BANNER"
      },
      {
        "name": "FACEBOOK_REELS_BANNER_DESKTOP"
      },
      {
        "name": "FACEBOOK_REELS_MOBILE"
      },
      {
        "name": "FACEBOOK_REELS_POSTLOOP"
      },
      {
        "name": "FACEBOOK_REELS_STICKER"
      },
      {
        "name": "FACEBOOK_STORY_MOBILE"
      },
      {
        "name": "FACEBOOK_STORY_STICKER_MOBILE"
      },
      {
        "name": "INSTAGRAM_EXPLORE_CONTEXTUAL"
      },
      {
        "name": "INSTAGRAM_EXPLORE_GRID_HOME"
      },
      {
        "name": "INSTAGRAM_EXPLORE_IMMERSIVE"
      },
      {
        "name": "INSTAGRAM_FEED_WEB"
      },
      {
        "name": "INSTAGRAM_FEED_WEB_M_SITE"
      },
      {
        "name": "INSTAGRAM_PROFILE_FEED"
      },
      {
        "name": "INSTAGRAM_REELS"
      },
      {
        "name": "INSTAGRAM_REELS_OVERLAY"
      },
      {
        "name": "INSTAGRAM_SEARCH_CHAIN"
      },
      {
        "name": "INSTAGRAM_SEARCH_GRID"
      },
      {
        "name": "INSTAGRAM_SHOP"
      },
      {
        "name": "INSTAGRAM_STANDARD"
      },
      {
        "name": "INSTAGRAM_STORY"
      },
      {
        "name": "INSTAGRAM_STORY_WEB"
      },
      {
        "name": "INSTAGRAM_STORY_WEB_M_SITE"
      },
      {
        "name": "INSTANT_ARTICLE_RECIRCULATION_AD"
      },
      {
        "name": "INSTANT_ARTICLE_STANDARD"
      },
      {
        "name": "INSTREAM_BANNER_DESKTOP"
      },
      {
        "name": "INSTREAM_BANNER_MOBILE"
      },
      {
        "name": "INSTREAM_VIDEO_DESKTOP"
      },
      {
        "name": "INSTREAM_VIDEO_IMAGE"
      },
      {
        "name": "INSTREAM_VIDEO_MOBILE"
      },
      {
        "name": "JOB_BROWSER_DESKTOP"
      },
      {
        "name": "JOB_BROWSER_MOBILE"
      },
      {
        "name": "MARKETPLACE_MOBILE"
      },
      {
        "name": "MESSENGER_MOBILE_INBOX_MEDIA"
      },
      {
        "name": "MESSENGER_MOBILE_STORY_MEDIA"
      },
      {
        "name": "MOBILE_BANNER"
      },
      {
        "name": "MOBILE_FEED_BASIC"
      },
      {
        "name": "MOBILE_FEED_STANDARD"
      },
      {
        "name": "MOBILE_FULLWIDTH"
      },
      {
        "name": "MOBILE_INTERSTITIAL"
      },
      {
        "name": "MOBILE_MEDIUM_RECTANGLE"
      },
      {
        "name": "MOBILE_NATIVE"
      },
      {
        "name": "RIGHT_COLUMN_STANDARD"
      },
      {
        "name": "SUGGESTED_VIDEO_DESKTOP"
      },
      {
        "name": "SUGGESTED_VIDEO_MOBILE"
      },
      {
        "name": "WATCH_FEED_HOME"
      },
      {
        "name": "WATCH_FEED_MOBILE"
      }
    ]
  },
  "FbAdSpendRecordCondition": {
    "kind": "input",
    "description": "A condition to be used against `FbAdSpendRecord` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "recordNumber",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `recordNumber` field."
      },
      {
        "name": "time",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `time` field."
      },
      {
        "name": "owner",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `owner` field."
      },
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "spend",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `spend` field."
      },
      {
        "name": "parent",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `parent` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "destination",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `destination` field."
      },
      {
        "name": "start",
        "type": "Date",
        "required": false,
        "description": "Checks for equality with the object’s `start` field."
      },
      {
        "name": "stop",
        "type": "Date",
        "required": false,
        "description": "Checks for equality with the object’s `stop` field."
      }
    ]
  },
  "FbAdSpendRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against `FbAdSpendRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "recordNumber",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `recordNumber` field."
      },
      {
        "name": "time",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `time` field."
      },
      {
        "name": "owner",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `owner` field."
      },
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "spend",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `spend` field."
      },
      {
        "name": "parent",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `parent` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "destination",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `destination` field."
      },
      {
        "name": "start",
        "type": "DateFilter",
        "required": false,
        "description": "Filter by the object’s `start` field."
      },
      {
        "name": "stop",
        "type": "DateFilter",
        "required": false,
        "description": "Filter by the object’s `stop` field."
      },
      {
        "name": "userEntityByOwner",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByOwner` relation."
      },
      {
        "name": "and",
        "type": "[FbAdSpendRecordFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[FbAdSpendRecordFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "FbAdSpendRecordFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "FbAdSpendRecordInputRecordInput": {
    "kind": "input",
    "description": "An input for mutations affecting `FbAdSpendRecordInputRecord`",
    "fields": [
      {
        "name": "owner",
        "type": "String",
        "required": false
      },
      {
        "name": "id",
        "type": "String",
        "required": false
      },
      {
        "name": "name",
        "type": "String",
        "required": false
      },
      {
        "name": "spend",
        "type": "Float",
        "required": false
      },
      {
        "name": "parent",
        "type": "String",
        "required": false
      },
      {
        "name": "destination",
        "type": "String",
        "required": false
      },
      {
        "name": "start",
        "type": "Date",
        "required": false
      },
      {
        "name": "stop",
        "type": "Date",
        "required": false
      }
    ]
  },
  "FbAdSpendRecordsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `FbAdSpendRecord`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "RECORD_NUMBER_ASC"
      },
      {
        "name": "RECORD_NUMBER_DESC"
      },
      {
        "name": "TIME_ASC"
      },
      {
        "name": "TIME_DESC"
      },
      {
        "name": "OWNER_ASC"
      },
      {
        "name": "OWNER_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "SPEND_ASC"
      },
      {
        "name": "SPEND_DESC"
      },
      {
        "name": "PARENT_ASC"
      },
      {
        "name": "PARENT_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "DESTINATION_ASC"
      },
      {
        "name": "DESTINATION_DESC"
      },
      {
        "name": "START_ASC"
      },
      {
        "name": "START_DESC"
      },
      {
        "name": "STOP_ASC"
      },
      {
        "name": "STOP_DESC"
      }
    ]
  },
  "FbBidStrategy": {
    "kind": "enum",
    "values": [
      {
        "name": "LOWEST_COST_WITHOUT_CAP"
      },
      {
        "name": "LOWEST_COST_WITH_BID_CAP"
      },
      {
        "name": "COST_CAP"
      }
    ]
  },
  "FbBillingEvent": {
    "kind": "enum",
    "values": [
      {
        "name": "APP_INSTALLS"
      },
      {
        "name": "CLICKS"
      },
      {
        "name": "IMPRESSIONS"
      },
      {
        "name": "LINK_CLICKS"
      },
      {
        "name": "NONE"
      },
      {
        "name": "OFFER_CLAIMS"
      },
      {
        "name": "PAGE_LIKES"
      },
      {
        "name": "POST_ENGAGEMENT"
      },
      {
        "name": "THRUPLAY"
      },
      {
        "name": "PURCHASE"
      },
      {
        "name": "LISTING_INTERACTION"
      }
    ]
  },
  "FbBudgetRecordCondition": {
    "kind": "input",
    "description": "A condition to be used against `FbBudgetRecord` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "recordNumber",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `recordNumber` field."
      },
      {
        "name": "time",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `time` field."
      },
      {
        "name": "owner",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `owner` field."
      },
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "type",
        "type": "BudgetedType",
        "required": false,
        "description": "Checks for equality with the object’s `type` field."
      },
      {
        "name": "budgetRemaining",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `budgetRemaining` field."
      },
      {
        "name": "dailyBudget",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `dailyBudget` field."
      },
      {
        "name": "lifetimeBudget",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `lifetimeBudget` field."
      },
      {
        "name": "hasAppmanaAds",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `hasAppmanaAds` field."
      },
      {
        "name": "parent",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `parent` field."
      }
    ]
  },
  "FbBudgetRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against `FbBudgetRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "recordNumber",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `recordNumber` field."
      },
      {
        "name": "time",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `time` field."
      },
      {
        "name": "owner",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `owner` field."
      },
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "type",
        "type": "BudgetedTypeFilter",
        "required": false,
        "description": "Filter by the object’s `type` field."
      },
      {
        "name": "budgetRemaining",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `budgetRemaining` field."
      },
      {
        "name": "dailyBudget",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `dailyBudget` field."
      },
      {
        "name": "lifetimeBudget",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `lifetimeBudget` field."
      },
      {
        "name": "hasAppmanaAds",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `hasAppmanaAds` field."
      },
      {
        "name": "parent",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `parent` field."
      },
      {
        "name": "userEntityByOwner",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByOwner` relation."
      },
      {
        "name": "and",
        "type": "[FbBudgetRecordFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[FbBudgetRecordFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "FbBudgetRecordFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "FbBudgetRecordInputRecordInput": {
    "kind": "input",
    "description": "An input for mutations affecting `FbBudgetRecordInputRecord`",
    "fields": [
      {
        "name": "owner",
        "type": "String",
        "required": false
      },
      {
        "name": "id",
        "type": "String",
        "required": false
      },
      {
        "name": "name",
        "type": "String",
        "required": false
      },
      {
        "name": "type",
        "type": "BudgetedType",
        "required": false
      },
      {
        "name": "budgetRemaining",
        "type": "Int",
        "required": false
      },
      {
        "name": "dailyBudget",
        "type": "Int",
        "required": false
      },
      {
        "name": "lifetimeBudget",
        "type": "Int",
        "required": false
      },
      {
        "name": "hasAppmanaAds",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "parent",
        "type": "String",
        "required": false
      }
    ]
  },
  "FbBudgetRecordsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `FbBudgetRecord`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "RECORD_NUMBER_ASC"
      },
      {
        "name": "RECORD_NUMBER_DESC"
      },
      {
        "name": "TIME_ASC"
      },
      {
        "name": "TIME_DESC"
      },
      {
        "name": "OWNER_ASC"
      },
      {
        "name": "OWNER_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "TYPE_ASC"
      },
      {
        "name": "TYPE_DESC"
      },
      {
        "name": "BUDGET_REMAINING_ASC"
      },
      {
        "name": "BUDGET_REMAINING_DESC"
      },
      {
        "name": "DAILY_BUDGET_ASC"
      },
      {
        "name": "DAILY_BUDGET_DESC"
      },
      {
        "name": "LIFETIME_BUDGET_ASC"
      },
      {
        "name": "LIFETIME_BUDGET_DESC"
      },
      {
        "name": "HAS_APPMANA_ADS_ASC"
      },
      {
        "name": "HAS_APPMANA_ADS_DESC"
      },
      {
        "name": "PARENT_ASC"
      },
      {
        "name": "PARENT_DESC"
      }
    ]
  },
  "FbCallToActionType": {
    "kind": "enum",
    "values": [
      {
        "name": "OPEN_LINK"
      },
      {
        "name": "LIKE_PAGE"
      },
      {
        "name": "SHOP_NOW"
      },
      {
        "name": "PLAY_GAME"
      },
      {
        "name": "INSTALL_APP"
      },
      {
        "name": "USE_APP"
      },
      {
        "name": "CALL"
      },
      {
        "name": "CALL_ME"
      },
      {
        "name": "VIDEO_CALL"
      },
      {
        "name": "INSTALL_MOBILE_APP"
      },
      {
        "name": "USE_MOBILE_APP"
      },
      {
        "name": "MOBILE_DOWNLOAD"
      },
      {
        "name": "BOOK_TRAVEL"
      },
      {
        "name": "LISTEN_MUSIC"
      },
      {
        "name": "WATCH_VIDEO"
      },
      {
        "name": "LEARN_MORE"
      },
      {
        "name": "SIGN_UP"
      },
      {
        "name": "DOWNLOAD"
      },
      {
        "name": "WATCH_MORE"
      },
      {
        "name": "NO_BUTTON"
      },
      {
        "name": "VISIT_PAGES_FEED"
      },
      {
        "name": "CALL_NOW"
      },
      {
        "name": "APPLY_NOW"
      },
      {
        "name": "CONTACT"
      },
      {
        "name": "BUY_NOW"
      },
      {
        "name": "GET_OFFER"
      },
      {
        "name": "GET_OFFER_VIEW"
      },
      {
        "name": "BUY_TICKETS"
      },
      {
        "name": "UPDATE_APP"
      },
      {
        "name": "GET_DIRECTIONS"
      },
      {
        "name": "BUY"
      },
      {
        "name": "SEND_UPDATES"
      },
      {
        "name": "MESSAGE_PAGE"
      },
      {
        "name": "DONATE"
      },
      {
        "name": "SUBSCRIBE"
      },
      {
        "name": "SAY_THANKS"
      },
      {
        "name": "SELL_NOW"
      },
      {
        "name": "SHARE"
      },
      {
        "name": "DONATE_NOW"
      },
      {
        "name": "GET_QUOTE"
      },
      {
        "name": "CONTACT_US"
      },
      {
        "name": "ORDER_NOW"
      },
      {
        "name": "START_ORDER"
      },
      {
        "name": "ADD_TO_CART"
      },
      {
        "name": "VIDEO_ANNOTATION"
      },
      {
        "name": "MOMENTS"
      },
      {
        "name": "RECORD_NOW"
      },
      {
        "name": "REFER_FRIENDS"
      },
      {
        "name": "REQUEST_TIME"
      },
      {
        "name": "GET_SHOWTIMES"
      },
      {
        "name": "LISTEN_NOW"
      },
      {
        "name": "WOODHENGE_SUPPORT"
      },
      {
        "name": "SOTTO_SUBSCRIBE"
      },
      {
        "name": "FOLLOW_USER"
      },
      {
        "name": "RAISE_MONEY"
      },
      {
        "name": "EVENT_RSVP"
      },
      {
        "name": "WHATSAPP_MESSAGE"
      },
      {
        "name": "FOLLOW_NEWS_STORYLINE"
      },
      {
        "name": "SEE_MORE"
      },
      {
        "name": "FIND_A_GROUP"
      },
      {
        "name": "FIND_YOUR_GROUPS"
      },
      {
        "name": "PAY_TO_ACCESS"
      },
      {
        "name": "PURCHASE_GIFT_CARDS"
      },
      {
        "name": "FOLLOW_PAGE"
      },
      {
        "name": "SEND_A_GIFT"
      },
      {
        "name": "SWIPE_UP_SHOP"
      },
      {
        "name": "SWIPE_UP_PRODUCT"
      },
      {
        "name": "SEND_GIFT_MONEY"
      },
      {
        "name": "PLAY_GAME_ON_FACEBOOK"
      },
      {
        "name": "GET_STARTED"
      },
      {
        "name": "OPEN_INSTANT_APP"
      },
      {
        "name": "AUDIO_CALL"
      }
    ]
  },
  "FbDatePreset": {
    "kind": "enum",
    "values": [
      {
        "name": "today"
      },
      {
        "name": "yesterday"
      },
      {
        "name": "this_month"
      },
      {
        "name": "last_month"
      },
      {
        "name": "this_quarter"
      },
      {
        "name": "maximum"
      },
      {
        "name": "data_maximum"
      },
      {
        "name": "last_3d"
      },
      {
        "name": "last_7d"
      },
      {
        "name": "last_14d"
      },
      {
        "name": "last_28d"
      },
      {
        "name": "last_30d"
      },
      {
        "name": "last_90d"
      },
      {
        "name": "last_week_mon_sun"
      },
      {
        "name": "last_week_sun_sat"
      },
      {
        "name": "last_quarter"
      },
      {
        "name": "last_year"
      },
      {
        "name": "this_week_mon_today"
      },
      {
        "name": "this_week_sun_today"
      },
      {
        "name": "this_year"
      }
    ]
  },
  "FbFilter": {
    "kind": "input",
    "fields": [
      {
        "name": "field",
        "type": "String!",
        "required": true
      },
      {
        "name": "operator",
        "type": "FbOperator!",
        "required": true
      },
      {
        "name": "value",
        "type": "JSON!",
        "required": true
      }
    ]
  },
  "FbInsightLevel": {
    "kind": "enum",
    "values": [
      {
        "name": "delivery_ad"
      },
      {
        "name": "politicalad"
      },
      {
        "name": "ad"
      },
      {
        "name": "adset"
      },
      {
        "name": "campaign"
      },
      {
        "name": "account"
      }
    ]
  },
  "FbJsonBlobCondition": {
    "kind": "input",
    "description": "A condition to be used against `FbJsonBlob` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "time",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `time` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "json",
        "type": "JSON",
        "required": false,
        "description": "Checks for equality with the object’s `json` field."
      },
      {
        "name": "owner",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `owner` field."
      },
      {
        "name": "accountId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `accountId` field."
      }
    ]
  },
  "FbJsonBlobFilter": {
    "kind": "input",
    "description": "A filter to be used against `FbJsonBlob` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "time",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `time` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "owner",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `owner` field."
      },
      {
        "name": "accountId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `accountId` field."
      },
      {
        "name": "userEntityByOwner",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByOwner` relation."
      },
      {
        "name": "and",
        "type": "[FbJsonBlobFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[FbJsonBlobFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "FbJsonBlobFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "FbJsonBlobInputRecordInput": {
    "kind": "input",
    "description": "An input for mutations affecting `FbJsonBlobInputRecord`",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false
      },
      {
        "name": "name",
        "type": "String",
        "required": false
      },
      {
        "name": "json",
        "type": "JSON",
        "required": false
      }
    ]
  },
  "FbJsonBlobsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `FbJsonBlob`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "TIME_ASC"
      },
      {
        "name": "TIME_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "JSON_ASC"
      },
      {
        "name": "JSON_DESC"
      },
      {
        "name": "OWNER_ASC"
      },
      {
        "name": "OWNER_DESC"
      },
      {
        "name": "ACCOUNT_ID_ASC"
      },
      {
        "name": "ACCOUNT_ID_DESC"
      }
    ]
  },
  "FbObjective": {
    "kind": "enum",
    "values": [
      {
        "name": "APP_INSTALLS"
      },
      {
        "name": "BRAND_AWARENESS"
      },
      {
        "name": "EVENT_RESPONSES"
      },
      {
        "name": "LEAD_GENERATION"
      },
      {
        "name": "LINK_CLICKS"
      },
      {
        "name": "LOCAL_AWARENESS"
      },
      {
        "name": "MESSAGES"
      },
      {
        "name": "OFFER_CLAIMS"
      },
      {
        "name": "PAGE_LIKES"
      },
      {
        "name": "POST_ENGAGEMENT"
      },
      {
        "name": "PRODUCT_CATALOG_SALES"
      },
      {
        "name": "REACH"
      },
      {
        "name": "STORE_VISITS"
      },
      {
        "name": "VIDEO_VIEWS"
      },
      {
        "name": "CONVERSIONS"
      }
    ]
  },
  "FbObjectType": {
    "kind": "enum",
    "values": [
      {
        "name": "APPLICATION"
      },
      {
        "name": "DOMAIN"
      },
      {
        "name": "EVENT"
      },
      {
        "name": "OFFER"
      },
      {
        "name": "PAGE"
      },
      {
        "name": "PHOTO"
      },
      {
        "name": "SHARE"
      },
      {
        "name": "STATUS"
      },
      {
        "name": "STORE_ITEM"
      },
      {
        "name": "VIDEO"
      },
      {
        "name": "INVALID"
      },
      {
        "name": "PRIVACY_CHECK_FAIL"
      },
      {
        "name": "POST_DELETED"
      },
      {
        "name": "CAMPAIGN"
      },
      {
        "name": "AD_SET"
      },
      {
        "name": "AD"
      }
    ]
  },
  "FbObjectTypeFilter": {
    "kind": "input",
    "description": "A filter to be used against FbObjectType fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "FbObjectType",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "FbObjectType",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "FbObjectType",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "FbObjectType",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[FbObjectType!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[FbObjectType!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "FbObjectType",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "FbObjectType",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "FbObjectType",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "FbObjectType",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "FbOperator": {
    "kind": "enum",
    "values": [
      {
        "name": "EQUAL"
      },
      {
        "name": "NOT_EQUAL"
      },
      {
        "name": "GREATER_THAN"
      },
      {
        "name": "GREATER_THAN_OR_EQUAL"
      },
      {
        "name": "LESS_THAN"
      },
      {
        "name": "LESS_THAN_OR_EQUAL"
      },
      {
        "name": "IN_RANGE"
      },
      {
        "name": "NOT_IN_RANGE"
      },
      {
        "name": "CONTAIN"
      },
      {
        "name": "NOT_CONTAIN"
      },
      {
        "name": "IN"
      },
      {
        "name": "NOT_IN"
      },
      {
        "name": "STARTS_WITH"
      },
      {
        "name": "ENDS_WITH"
      },
      {
        "name": "ANY"
      },
      {
        "name": "ALL"
      },
      {
        "name": "AFTER"
      },
      {
        "name": "BEFORE"
      },
      {
        "name": "ON_OR_AFTER"
      },
      {
        "name": "ON_OR_BEFORE"
      },
      {
        "name": "NONE"
      },
      {
        "name": "TOP"
      }
    ]
  },
  "FbOptimizationGoal": {
    "kind": "enum",
    "values": [
      {
        "name": "NONE"
      },
      {
        "name": "APP_INSTALLS"
      },
      {
        "name": "AD_RECALL_LIFT"
      },
      {
        "name": "ENGAGED_USERS"
      },
      {
        "name": "EVENT_RESPONSES"
      },
      {
        "name": "IMPRESSIONS"
      },
      {
        "name": "LEAD_GENERATION"
      },
      {
        "name": "QUALITY_LEAD"
      },
      {
        "name": "LINK_CLICKS"
      },
      {
        "name": "OFFSITE_CONVERSIONS"
      },
      {
        "name": "PAGE_LIKES"
      },
      {
        "name": "POST_ENGAGEMENT"
      },
      {
        "name": "QUALITY_CALL"
      },
      {
        "name": "REACH"
      },
      {
        "name": "LANDING_PAGE_VIEWS"
      },
      {
        "name": "VISIT_INSTAGRAM_PROFILE"
      },
      {
        "name": "VALUE"
      },
      {
        "name": "THRUPLAY"
      },
      {
        "name": "DERIVED_EVENTS"
      },
      {
        "name": "APP_INSTALLS_AND_OFFSITE_CONVERSIONS"
      },
      {
        "name": "CONVERSATIONS"
      },
      {
        "name": "IN_APP_VALUE"
      },
      {
        "name": "MESSAGING_PURCHASE_CONVERSION"
      },
      {
        "name": "MESSAGING_APPOINTMENT_CONVERSION"
      }
    ]
  },
  "FbOptimizationType": {
    "kind": "enum",
    "values": [
      {
        "name": "ASSET_CUSTOMIZATION"
      },
      {
        "name": "LANGUAGE"
      },
      {
        "name": "PLACEMENT"
      },
      {
        "name": "REGULAR"
      },
      {
        "name": "FORMAT_AUTOMATION"
      }
    ]
  },
  "FbStatus": {
    "kind": "enum",
    "values": [
      {
        "name": "ACTIVE"
      },
      {
        "name": "PAUSED"
      },
      {
        "name": "DELETED"
      },
      {
        "name": "PENDING_REVIEW"
      },
      {
        "name": "DISAPPROVED"
      },
      {
        "name": "PREAPPROVED"
      },
      {
        "name": "PENDING_BILLING_INFO"
      },
      {
        "name": "CAMPAIGN_PAUSED"
      },
      {
        "name": "ARCHIVED"
      },
      {
        "name": "ADSET_PAUSED"
      },
      {
        "name": "IN_PROCESS"
      },
      {
        "name": "WITH_ISSUES"
      }
    ]
  },
  "FbTimeRange": {
    "kind": "input",
    "fields": [
      {
        "name": "since",
        "type": "String!",
        "required": true
      },
      {
        "name": "until",
        "type": "String!",
        "required": true
      }
    ]
  },
  "FbTrackedObjectCondition": {
    "kind": "input",
    "description": "A condition to be used against `FbTrackedObject` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "owner",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `owner` field."
      },
      {
        "name": "accountId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `accountId` field."
      },
      {
        "name": "type",
        "type": "FbObjectType",
        "required": false,
        "description": "Checks for equality with the object’s `type` field."
      },
      {
        "name": "lastChecked",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `lastChecked` field."
      }
    ]
  },
  "FbTrackedObjectFilter": {
    "kind": "input",
    "description": "A filter to be used against `FbTrackedObject` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "owner",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `owner` field."
      },
      {
        "name": "accountId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `accountId` field."
      },
      {
        "name": "type",
        "type": "FbObjectTypeFilter",
        "required": false,
        "description": "Filter by the object’s `type` field."
      },
      {
        "name": "lastChecked",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `lastChecked` field."
      },
      {
        "name": "userEntityByOwner",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByOwner` relation."
      },
      {
        "name": "and",
        "type": "[FbTrackedObjectFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[FbTrackedObjectFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "FbTrackedObjectFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "FbTrackedObjectInputRecordInput": {
    "kind": "input",
    "description": "An input for mutations affecting `FbTrackedObjectInputRecord`",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false
      },
      {
        "name": "owner",
        "type": "String",
        "required": false
      },
      {
        "name": "accountId",
        "type": "String",
        "required": false
      },
      {
        "name": "type",
        "type": "FbObjectType",
        "required": false
      }
    ]
  },
  "FbTrackedObjectsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `FbTrackedObject`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "OWNER_ASC"
      },
      {
        "name": "OWNER_DESC"
      },
      {
        "name": "ACCOUNT_ID_ASC"
      },
      {
        "name": "ACCOUNT_ID_DESC"
      },
      {
        "name": "TYPE_ASC"
      },
      {
        "name": "TYPE_DESC"
      },
      {
        "name": "LAST_CHECKED_ASC"
      },
      {
        "name": "LAST_CHECKED_DESC"
      }
    ]
  },
  "FederatedIdentitiesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `FederatedIdentity`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "IDENTITY_PROVIDER_ASC"
      },
      {
        "name": "IDENTITY_PROVIDER_DESC"
      },
      {
        "name": "REALM_ID_ASC"
      },
      {
        "name": "REALM_ID_DESC"
      },
      {
        "name": "FEDERATED_USER_ID_ASC"
      },
      {
        "name": "FEDERATED_USER_ID_DESC"
      },
      {
        "name": "FEDERATED_USERNAME_ASC"
      },
      {
        "name": "FEDERATED_USERNAME_DESC"
      },
      {
        "name": "TOKEN_ASC"
      },
      {
        "name": "TOKEN_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      }
    ]
  },
  "FederatedIdentityCondition": {
    "kind": "input",
    "description": "A condition to be used against `FederatedIdentity` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "identityProvider",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `identityProvider` field."
      },
      {
        "name": "realmId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `realmId` field."
      },
      {
        "name": "federatedUserId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `federatedUserId` field."
      },
      {
        "name": "federatedUsername",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `federatedUsername` field."
      },
      {
        "name": "token",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `token` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      }
    ]
  },
  "FederatedIdentityFilter": {
    "kind": "input",
    "description": "A filter to be used against `FederatedIdentity` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "identityProvider",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `identityProvider` field."
      },
      {
        "name": "realmId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `realmId` field."
      },
      {
        "name": "federatedUserId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `federatedUserId` field."
      },
      {
        "name": "federatedUsername",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `federatedUsername` field."
      },
      {
        "name": "token",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `token` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[FederatedIdentityFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[FederatedIdentityFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "FederatedIdentityFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "Float": {
    "kind": "scalar",
    "description": "The `Float` scalar type represents signed double-precision fractional values as specified by [IEEE 754](https://en.wikipedia.org/wiki/IEEE_floating_point)."
  },
  "FloatFilter": {
    "kind": "input",
    "description": "A filter to be used against Float fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Float",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Float",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Float",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Float",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Float!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Float!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "Float",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "Float",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "Float",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "Float",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "GeneratedStillCondition": {
    "kind": "input",
    "description": "A condition to be used against `GeneratedStill` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      },
      {
        "name": "src",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `src` field."
      },
      {
        "name": "createdAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `createdAt` field."
      },
      {
        "name": "session",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `session` field."
      }
    ]
  },
  "GeneratedStillFilter": {
    "kind": "input",
    "description": "A filter to be used against `GeneratedStill` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "src",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `src` field."
      },
      {
        "name": "createdAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `createdAt` field."
      },
      {
        "name": "session",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `session` field."
      },
      {
        "name": "stillIsInAdSetsByGeneratedStillId",
        "type": "GeneratedStillToManyStillIsInAdSetFilter",
        "required": false,
        "description": "Filter by the object’s `stillIsInAdSetsByGeneratedStillId` relation."
      },
      {
        "name": "stillIsInAdSetsByGeneratedStillIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `stillIsInAdSetsByGeneratedStillId` exist."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "sessionBySession",
        "type": "SessionFilter",
        "required": false,
        "description": "Filter by the object’s `sessionBySession` relation."
      },
      {
        "name": "sessionBySessionExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `sessionBySession` exists."
      },
      {
        "name": "and",
        "type": "[GeneratedStillFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[GeneratedStillFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "GeneratedStillsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `GeneratedStill`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      },
      {
        "name": "SRC_ASC"
      },
      {
        "name": "SRC_DESC"
      },
      {
        "name": "CREATED_AT_ASC"
      },
      {
        "name": "CREATED_AT_DESC"
      },
      {
        "name": "SESSION_ASC"
      },
      {
        "name": "SESSION_DESC"
      }
    ]
  },
  "GeneratedStillToManyStillIsInAdSetFilter": {
    "kind": "input",
    "description": "A filter to be used against many `StillIsInAdSet` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "Every related `StillIsInAdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "Some related `StillIsInAdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "No related `StillIsInAdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartInput": {
    "kind": "input",
    "description": "Chart defines the template of the v1.HelmChart that should be created\nfor this HelmRelease.",
    "fields": [
      {
        "name": "metadata",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartMetadataInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecInput!",
        "required": true
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartMetadataInput": {
    "kind": "input",
    "description": "ObjectMeta holds the template for metadata like labels and annotations.",
    "fields": [
      {
        "name": "annotations",
        "type": "JSON",
        "required": false,
        "description": "Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/"
      },
      {
        "name": "labels",
        "type": "JSON",
        "required": false,
        "description": "Map of string keys and values that can be used to organize and categorize\n(scope and select) objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefInput": {
    "kind": "input",
    "description": "ChartRef holds a reference to a source controller resource containing the\nHelm chart artifact.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion of the referent."
      },
      {
        "name": "kind",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefKind!",
        "required": true
      },
      {
        "name": "name",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefName!",
        "required": true,
        "description": "Name of the referent."
      },
      {
        "name": "namespace",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefNamespace",
        "required": false,
        "description": "Namespace of the referent, defaults to the namespace of the Kubernetes\nresource object that contains the reference."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefKind": {
    "kind": "enum",
    "description": "Kind of the referent.",
    "values": [
      {
        "name": "OCIRepository"
      },
      {
        "name": "HelmChart"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefName": {
    "kind": "scalar",
    "description": "Name of the referent."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefNamespace": {
    "kind": "scalar",
    "description": "Namespace of the referent, defaults to the namespace of the Kubernetes\nresource object that contains the reference."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecChart": {
    "kind": "scalar",
    "description": "The name or path the Helm chart is available at in the SourceRef."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecInput": {
    "kind": "input",
    "description": "Spec holds the template for the v1.HelmChartSpec for this HelmRelease.",
    "fields": [
      {
        "name": "chart",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecChart!",
        "required": true,
        "description": "The name or path the Helm chart is available at in the SourceRef."
      },
      {
        "name": "ignoreMissingValuesFiles",
        "type": "Boolean",
        "required": false,
        "description": "IgnoreMissingValuesFiles controls whether to silently ignore missing values files rather than failing."
      },
      {
        "name": "interval",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecInterval",
        "required": false
      },
      {
        "name": "reconcileStrategy",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecReconcileStrategy",
        "required": false
      },
      {
        "name": "sourceRef",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefInput!",
        "required": true
      },
      {
        "name": "valuesFiles",
        "type": "[String]",
        "required": false,
        "description": "Alternative list of values files to use as the chart values (values.yaml\nis not included by default), expected to be a relative path in the SourceRef.\nValues files are merged in the order of this list with the last file overriding\nthe first. Ignored when omitted."
      },
      {
        "name": "verify",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecVerifyInput",
        "required": false
      },
      {
        "name": "version",
        "type": "String",
        "required": false,
        "description": "Version semver expression, ignored for charts from v1.GitRepository and\nv1beta2.Bucket sources. Defaults to latest when omitted."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecInterval": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecReconcileStrategy": {
    "kind": "enum",
    "description": "Determines what enables the creation of a new artifact. Valid values are\n('ChartVersion', 'Revision').\nSee the documentation of the values for an explanation on their behavior.\nDefaults to ChartVersion when omitted.",
    "values": [
      {
        "name": "ChartVersion"
      },
      {
        "name": "Revision"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefInput": {
    "kind": "input",
    "description": "The name and namespace of the v1.Source the chart is available at.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion of the referent."
      },
      {
        "name": "kind",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefKind!",
        "required": true
      },
      {
        "name": "name",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefName!",
        "required": true,
        "description": "Name of the referent."
      },
      {
        "name": "namespace",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefNamespace",
        "required": false,
        "description": "Namespace of the referent."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefKind": {
    "kind": "enum",
    "description": "Kind of the referent.",
    "values": [
      {
        "name": "HelmRepository"
      },
      {
        "name": "GitRepository"
      },
      {
        "name": "Bucket"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefName": {
    "kind": "scalar",
    "description": "Name of the referent."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecSourceRefNamespace": {
    "kind": "scalar",
    "description": "Namespace of the referent."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecVerifyInput": {
    "kind": "input",
    "description": "Verify contains the secret name containing the trusted public keys\nused to verify the signature and specifies which provider to use to check\nwhether OCI image is authentic.\nThis field is only supported for OCI sources.\nChart dependencies, which are not bundled in the umbrella chart artifact,\nare not verified.",
    "fields": [
      {
        "name": "provider",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecVerifyProvider!",
        "required": true
      },
      {
        "name": "secretRef",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecVerifySecretRefInput",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecVerifyProvider": {
    "kind": "enum",
    "description": "Provider specifies the technology used to sign the OCI Helm chart.",
    "values": [
      {
        "name": "cosign"
      },
      {
        "name": "notation"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecChartSpecVerifySecretRefInput": {
    "kind": "input",
    "description": "SecretRef specifies the Kubernetes Secret containing the\ntrusted public keys.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name of the referent."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecDependsOnItemsInput": {
    "kind": "input",
    "description": "NamespacedObjectReference contains enough information to locate the referenced Kubernetes resource object in any\nnamespace.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name of the referent."
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false,
        "description": "Namespace of the referent, when not specified it acts as LocalObjectReference."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionIgnoreItemsInput": {
    "kind": "input",
    "description": "IgnoreRule defines a rule to selectively disregard specific changes during\nthe drift detection process.",
    "fields": [
      {
        "name": "paths",
        "type": "[String]!",
        "required": true,
        "description": "Paths is a list of JSON Pointer (RFC 6901) paths to be excluded from\nconsideration in a Kubernetes object."
      },
      {
        "name": "target",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionIgnoreItemsTargetInput",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionIgnoreItemsTargetInput": {
    "kind": "input",
    "description": "Target is a selector for specifying Kubernetes objects to which this\nrule applies.\nIf Target is not set, the Paths will be ignored for all Kubernetes\nobjects within the manifest of the Helm release.",
    "fields": [
      {
        "name": "annotationSelector",
        "type": "String",
        "required": false,
        "description": "AnnotationSelector is a string that follows the label selection expression\nhttps://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api\nIt matches with the resource annotations."
      },
      {
        "name": "group",
        "type": "String",
        "required": false,
        "description": "Group is the API group to select resources from.\nTogether with Version and Kind it is capable of unambiguously identifying and/or selecting resources.\nhttps://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind of the API Group to select resources from.\nTogether with Group and Version it is capable of unambiguously\nidentifying and/or selecting resources.\nhttps://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md"
      },
      {
        "name": "labelSelector",
        "type": "String",
        "required": false,
        "description": "LabelSelector is a string that follows the label selection expression\nhttps://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api\nIt matches with the resource labels."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name to match resources with."
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false,
        "description": "Namespace to select resources from."
      },
      {
        "name": "version",
        "type": "String",
        "required": false,
        "description": "Version of the API Group to select resources from.\nTogether with Group and Kind it is capable of unambiguously identifying and/or selecting resources.\nhttps://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionInput": {
    "kind": "input",
    "description": "DriftDetection holds the configuration for detecting and handling\ndifferences between the manifest in the Helm storage and the resources\ncurrently existing in the cluster.",
    "fields": [
      {
        "name": "ignore",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionIgnoreItemsInput]",
        "required": false,
        "description": "Ignore contains a list of rules for specifying which changes to ignore\nduring diffing."
      },
      {
        "name": "mode",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionMode",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionMode": {
    "kind": "enum",
    "description": "Mode defines how differences should be handled between the Helm manifest\nand the manifest currently applied to the cluster.\nIf not explicitly set, it defaults to DiffModeDisabled.",
    "values": [
      {
        "name": "enabled"
      },
      {
        "name": "warn"
      },
      {
        "name": "disabled"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecInput": {
    "kind": "input",
    "description": "HelmReleaseSpec defines the desired state of a Helm release.",
    "fields": [
      {
        "name": "chart",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartInput",
        "required": false
      },
      {
        "name": "chartRef",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecChartRefInput",
        "required": false
      },
      {
        "name": "dependsOn",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecDependsOnItemsInput]",
        "required": false,
        "description": "DependsOn may contain a meta.NamespacedObjectReference slice with\nreferences to HelmRelease resources that must be ready before this HelmRelease\ncan be reconciled."
      },
      {
        "name": "driftDetection",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecDriftDetectionInput",
        "required": false
      },
      {
        "name": "install",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallInput",
        "required": false
      },
      {
        "name": "interval",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecInterval!",
        "required": true
      },
      {
        "name": "kubeConfig",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecKubeConfigInput",
        "required": false
      },
      {
        "name": "maxHistory",
        "type": "Int",
        "required": false,
        "description": "MaxHistory is the number of revisions saved by Helm for this HelmRelease.\nUse '0' for an unlimited number of revisions; defaults to '5'."
      },
      {
        "name": "persistentClient",
        "type": "Boolean",
        "required": false,
        "description": "PersistentClient tells the controller to use a persistent Kubernetes\nclient for this release. When enabled, the client will be reused for the\nduration of the reconciliation, instead of being created and destroyed\nfor each (step of a) Helm action.\n\nThis can improve performance, but may cause issues with some Helm charts\nthat for example do create Custom Resource Definitions during installation\noutside Helm's CRD lifecycle hooks, which are then not observed to be\navailable by e.g. post-install hooks.\n\nIf not set, it defaults to true."
      },
      {
        "name": "postRenderers",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsInput]",
        "required": false,
        "description": "PostRenderers holds an array of Helm PostRenderers, which will be applied in order\nof their definition."
      },
      {
        "name": "releaseName",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecReleaseName",
        "required": false,
        "description": "ReleaseName used for the Helm release. Defaults to a composition of\n'[TargetNamespace-]Name'."
      },
      {
        "name": "rollback",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecRollbackInput",
        "required": false
      },
      {
        "name": "serviceAccountName",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecServiceAccountName",
        "required": false,
        "description": "The name of the Kubernetes service account to impersonate\nwhen reconciling this HelmRelease."
      },
      {
        "name": "storageNamespace",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecStorageNamespace",
        "required": false,
        "description": "StorageNamespace used for the Helm storage.\nDefaults to the namespace of the HelmRelease."
      },
      {
        "name": "suspend",
        "type": "Boolean",
        "required": false,
        "description": "Suspend tells the controller to suspend reconciliation for this HelmRelease,\nit does not apply to already started reconciliations. Defaults to false."
      },
      {
        "name": "targetNamespace",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecTargetNamespace",
        "required": false,
        "description": "TargetNamespace to target when performing operations for the HelmRelease.\nDefaults to the namespace of the HelmRelease."
      },
      {
        "name": "test",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecTestInput",
        "required": false
      },
      {
        "name": "timeout",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecTimeout",
        "required": false
      },
      {
        "name": "uninstall",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUninstallInput",
        "required": false
      },
      {
        "name": "upgrade",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeInput",
        "required": false
      },
      {
        "name": "values",
        "type": "JSON",
        "required": false,
        "description": "Values holds the values for this Helm release."
      },
      {
        "name": "valuesFrom",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsInput]",
        "required": false,
        "description": "ValuesFrom holds references to resources containing Helm values for this HelmRelease,\nand information about how they should be merged."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallCrds": {
    "kind": "enum",
    "description": "CRDs upgrade CRDs from the Helm Chart's crds directory according\nto the CRD upgrade policy provided here. Valid values are `Skip`,\n`Create` or `CreateReplace`. Default is `Create` and if omitted\nCRDs are installed but not updated.\n\nSkip: do neither install nor replace (update) any CRDs.\n\nCreate: new CRDs are created, existing CRDs are neither updated nor deleted.\n\nCreateReplace: new CRDs are created, existing CRDs are updated (replaced)\nbut not deleted.\n\nBy default, CRDs are applied (installed) during Helm install action.\nWith this option users can opt in to CRD replace existing CRDs on Helm\ninstall actions, which is not (yet) natively supported by Helm.\nhttps://helm.sh/docs/chart_best_practices/custom_resource_definitions.",
    "values": [
      {
        "name": "Skip"
      },
      {
        "name": "Create"
      },
      {
        "name": "CreateReplace"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallInput": {
    "kind": "input",
    "description": "Install holds the configuration for Helm install actions for this HelmRelease.",
    "fields": [
      {
        "name": "crds",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallCrds",
        "required": false
      },
      {
        "name": "createNamespace",
        "type": "Boolean",
        "required": false,
        "description": "CreateNamespace tells the Helm install action to create the\nHelmReleaseSpec.TargetNamespace if it does not exist yet.\nOn uninstall, the namespace will not be garbage collected."
      },
      {
        "name": "disableHooks",
        "type": "Boolean",
        "required": false,
        "description": "DisableHooks prevents hooks from running during the Helm install action."
      },
      {
        "name": "disableOpenApiValidation",
        "type": "Boolean",
        "required": false,
        "description": "DisableOpenAPIValidation prevents the Helm install action from validating\nrendered templates against the Kubernetes OpenAPI Schema."
      },
      {
        "name": "disableSchemaValidation",
        "type": "Boolean",
        "required": false,
        "description": "DisableSchemaValidation prevents the Helm install action from validating\nthe values against the JSON Schema."
      },
      {
        "name": "disableTakeOwnership",
        "type": "Boolean",
        "required": false,
        "description": "DisableTakeOwnership disables taking ownership of existing resources\nduring the Helm install action. Defaults to false."
      },
      {
        "name": "disableWait",
        "type": "Boolean",
        "required": false,
        "description": "DisableWait disables the waiting for resources to be ready after a Helm\ninstall has been performed."
      },
      {
        "name": "disableWaitForJobs",
        "type": "Boolean",
        "required": false,
        "description": "DisableWaitForJobs disables waiting for jobs to complete after a Helm\ninstall has been performed."
      },
      {
        "name": "remediation",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallRemediationInput",
        "required": false
      },
      {
        "name": "replace",
        "type": "Boolean",
        "required": false,
        "description": "Replace tells the Helm install action to re-use the 'ReleaseName', but only\nif that name is a deleted release which remains in the history."
      },
      {
        "name": "skipCrDs",
        "type": "Boolean",
        "required": false,
        "description": "SkipCRDs tells the Helm install action to not install any CRDs. By default,\nCRDs are installed if not already present.\n\nDeprecated use CRD policy (`crds`) attribute with value `Skip` instead."
      },
      {
        "name": "timeout",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallTimeout",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallRemediationInput": {
    "kind": "input",
    "description": "Remediation holds the remediation configuration for when the Helm install\naction for the HelmRelease fails. The default is to not perform any action.",
    "fields": [
      {
        "name": "ignoreTestFailures",
        "type": "Boolean",
        "required": false,
        "description": "IgnoreTestFailures tells the controller to skip remediation when the Helm\ntests are run after an install action but fail. Defaults to\n'Test.IgnoreFailures'."
      },
      {
        "name": "remediateLastFailure",
        "type": "Boolean",
        "required": false,
        "description": "RemediateLastFailure tells the controller to remediate the last failure, when\nno retries remain. Defaults to 'false'."
      },
      {
        "name": "retries",
        "type": "Int",
        "required": false,
        "description": "Retries is the number of retries that should be attempted on failures before\nbailing. Remediation, using an uninstall, is performed between each attempt.\nDefaults to '0', a negative integer equals to unlimited retries."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecInstallTimeout": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecInterval": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecKubeConfigInput": {
    "kind": "input",
    "description": "KubeConfig for reconciling the HelmRelease on a remote cluster.\nWhen used in combination with HelmReleaseSpec.ServiceAccountName,\nforces the controller to act on behalf of that Service Account at the\ntarget cluster.\nIf the --default-service-account flag is set, its value will be used as\na controller level fallback for when HelmReleaseSpec.ServiceAccountName\nis empty.",
    "fields": [
      {
        "name": "secretRef",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecKubeConfigSecretRefInput!",
        "required": true
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecKubeConfigSecretRefInput": {
    "kind": "input",
    "description": "SecretRef holds the name of a secret that contains a key with\nthe kubeconfig file as the value. If no key is set, the key will default\nto 'value'.\nIt is recommended that the kubeconfig is self-contained, and the secret\nis regularly updated if credentials such as a cloud-access-token expire.\nCloud specific `cmd-path` auth helpers will not function without adding\nbinaries and credentials to the Pod that is responsible for reconciling\nKubernetes resources.",
    "fields": [
      {
        "name": "key",
        "type": "String",
        "required": false,
        "description": "Key in the Secret, when not specified an implementation-specific default key is used."
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name of the Secret."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsInput": {
    "kind": "input",
    "description": "PostRenderer contains a Helm PostRenderer specification.",
    "fields": [
      {
        "name": "kustomize",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizeInput",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizeImagesItemsInput": {
    "kind": "input",
    "description": "Image contains an image name, a new name, a new tag or digest, which will replace the original name and tag.",
    "fields": [
      {
        "name": "digest",
        "type": "String",
        "required": false,
        "description": "Digest is the value used to replace the original image tag.\nIf digest is present NewTag value is ignored."
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name is a tag-less image name."
      },
      {
        "name": "newName",
        "type": "String",
        "required": false,
        "description": "NewName is the value used to replace the original name."
      },
      {
        "name": "newTag",
        "type": "String",
        "required": false,
        "description": "NewTag is the value used to replace the original tag."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizeInput": {
    "kind": "input",
    "description": "Kustomization to apply as PostRenderer.",
    "fields": [
      {
        "name": "images",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizeImagesItemsInput]",
        "required": false,
        "description": "Images is a list of (image name, new name, new tag or digest)\nfor changing image names, tags or digests. This can also be achieved with a\npatch, but this operator is simpler to specify."
      },
      {
        "name": "patches",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizePatchesItemsInput]",
        "required": false,
        "description": "Strategic merge and JSON patches, defined as inline YAML objects,\ncapable of targeting objects based on kind, label and annotation selectors."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizePatchesItemsInput": {
    "kind": "input",
    "description": "Patch contains an inline StrategicMerge or JSON6902 patch, and the target the patch should\nbe applied to.",
    "fields": [
      {
        "name": "patch",
        "type": "String!",
        "required": true,
        "description": "Patch contains an inline StrategicMerge patch or an inline JSON6902 patch with\nan array of operation objects."
      },
      {
        "name": "target",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizePatchesItemsTargetInput",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecPostRenderersItemsKustomizePatchesItemsTargetInput": {
    "kind": "input",
    "description": "Target points to the resources that the patch document should be applied to.",
    "fields": [
      {
        "name": "annotationSelector",
        "type": "String",
        "required": false,
        "description": "AnnotationSelector is a string that follows the label selection expression\nhttps://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api\nIt matches with the resource annotations."
      },
      {
        "name": "group",
        "type": "String",
        "required": false,
        "description": "Group is the API group to select resources from.\nTogether with Version and Kind it is capable of unambiguously identifying and/or selecting resources.\nhttps://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind of the API Group to select resources from.\nTogether with Group and Version it is capable of unambiguously\nidentifying and/or selecting resources.\nhttps://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md"
      },
      {
        "name": "labelSelector",
        "type": "String",
        "required": false,
        "description": "LabelSelector is a string that follows the label selection expression\nhttps://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api\nIt matches with the resource labels."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name to match resources with."
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false,
        "description": "Namespace to select resources from."
      },
      {
        "name": "version",
        "type": "String",
        "required": false,
        "description": "Version of the API Group to select resources from.\nTogether with Group and Kind it is capable of unambiguously identifying and/or selecting resources.\nhttps://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecReleaseName": {
    "kind": "scalar",
    "description": "ReleaseName used for the Helm release. Defaults to a composition of\n'[TargetNamespace-]Name'."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecRollbackInput": {
    "kind": "input",
    "description": "Rollback holds the configuration for Helm rollback actions for this HelmRelease.",
    "fields": [
      {
        "name": "cleanupOnFail",
        "type": "Boolean",
        "required": false,
        "description": "CleanupOnFail allows deletion of new resources created during the Helm\nrollback action when it fails."
      },
      {
        "name": "disableHooks",
        "type": "Boolean",
        "required": false,
        "description": "DisableHooks prevents hooks from running during the Helm rollback action."
      },
      {
        "name": "disableWait",
        "type": "Boolean",
        "required": false,
        "description": "DisableWait disables the waiting for resources to be ready after a Helm\nrollback has been performed."
      },
      {
        "name": "disableWaitForJobs",
        "type": "Boolean",
        "required": false,
        "description": "DisableWaitForJobs disables waiting for jobs to complete after a Helm\nrollback has been performed."
      },
      {
        "name": "force",
        "type": "Boolean",
        "required": false,
        "description": "Force forces resource updates through a replacement strategy."
      },
      {
        "name": "recreate",
        "type": "Boolean",
        "required": false,
        "description": "Recreate performs pod restarts for the resource if applicable."
      },
      {
        "name": "timeout",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecRollbackTimeout",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecRollbackTimeout": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecServiceAccountName": {
    "kind": "scalar",
    "description": "The name of the Kubernetes service account to impersonate\nwhen reconciling this HelmRelease."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecStorageNamespace": {
    "kind": "scalar",
    "description": "StorageNamespace used for the Helm storage.\nDefaults to the namespace of the HelmRelease."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecTargetNamespace": {
    "kind": "scalar",
    "description": "TargetNamespace to target when performing operations for the HelmRelease.\nDefaults to the namespace of the HelmRelease."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecTestFiltersItemsInput": {
    "kind": "input",
    "description": "Filter holds the configuration for individual Helm test filters.",
    "fields": [
      {
        "name": "exclude",
        "type": "Boolean",
        "required": false,
        "description": "Exclude specifies whether the named test should be excluded."
      },
      {
        "name": "name",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecTestFiltersItemsName!",
        "required": true,
        "description": "Name is the name of the test."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecTestFiltersItemsName": {
    "kind": "scalar",
    "description": "Name is the name of the test."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecTestInput": {
    "kind": "input",
    "description": "Test holds the configuration for Helm test actions for this HelmRelease.",
    "fields": [
      {
        "name": "enable",
        "type": "Boolean",
        "required": false,
        "description": "Enable enables Helm test actions for this HelmRelease after an Helm install\nor upgrade action has been performed."
      },
      {
        "name": "filters",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseSpecTestFiltersItemsInput]",
        "required": false,
        "description": "Filters is a list of tests to run or exclude from running."
      },
      {
        "name": "ignoreFailures",
        "type": "Boolean",
        "required": false,
        "description": "IgnoreFailures tells the controller to skip remediation when the Helm tests\nare run but fail. Can be overwritten for tests run after install or upgrade\nactions in 'Install.IgnoreTestFailures' and 'Upgrade.IgnoreTestFailures'."
      },
      {
        "name": "timeout",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecTestTimeout",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecTestTimeout": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecTimeout": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUninstallDeletionPropagation": {
    "kind": "enum",
    "description": "DeletionPropagation specifies the deletion propagation policy when\na Helm uninstall is performed.",
    "values": [
      {
        "name": "background"
      },
      {
        "name": "foreground"
      },
      {
        "name": "orphan"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUninstallInput": {
    "kind": "input",
    "description": "Uninstall holds the configuration for Helm uninstall actions for this HelmRelease.",
    "fields": [
      {
        "name": "deletionPropagation",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUninstallDeletionPropagation",
        "required": false
      },
      {
        "name": "disableHooks",
        "type": "Boolean",
        "required": false,
        "description": "DisableHooks prevents hooks from running during the Helm rollback action."
      },
      {
        "name": "disableWait",
        "type": "Boolean",
        "required": false,
        "description": "DisableWait disables waiting for all the resources to be deleted after\na Helm uninstall is performed."
      },
      {
        "name": "keepHistory",
        "type": "Boolean",
        "required": false,
        "description": "KeepHistory tells Helm to remove all associated resources and mark the\nrelease as deleted, but retain the release history."
      },
      {
        "name": "timeout",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUninstallTimeout",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUninstallTimeout": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeCrds": {
    "kind": "enum",
    "description": "CRDs upgrade CRDs from the Helm Chart's crds directory according\nto the CRD upgrade policy provided here. Valid values are `Skip`,\n`Create` or `CreateReplace`. Default is `Skip` and if omitted\nCRDs are neither installed nor upgraded.\n\nSkip: do neither install nor replace (update) any CRDs.\n\nCreate: new CRDs are created, existing CRDs are neither updated nor deleted.\n\nCreateReplace: new CRDs are created, existing CRDs are updated (replaced)\nbut not deleted.\n\nBy default, CRDs are not applied during Helm upgrade action. With this\noption users can opt-in to CRD upgrade, which is not (yet) natively supported by Helm.\nhttps://helm.sh/docs/chart_best_practices/custom_resource_definitions.",
    "values": [
      {
        "name": "Skip"
      },
      {
        "name": "Create"
      },
      {
        "name": "CreateReplace"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeInput": {
    "kind": "input",
    "description": "Upgrade holds the configuration for Helm upgrade actions for this HelmRelease.",
    "fields": [
      {
        "name": "cleanupOnFail",
        "type": "Boolean",
        "required": false,
        "description": "CleanupOnFail allows deletion of new resources created during the Helm\nupgrade action when it fails."
      },
      {
        "name": "crds",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeCrds",
        "required": false
      },
      {
        "name": "disableHooks",
        "type": "Boolean",
        "required": false,
        "description": "DisableHooks prevents hooks from running during the Helm upgrade action."
      },
      {
        "name": "disableOpenApiValidation",
        "type": "Boolean",
        "required": false,
        "description": "DisableOpenAPIValidation prevents the Helm upgrade action from validating\nrendered templates against the Kubernetes OpenAPI Schema."
      },
      {
        "name": "disableSchemaValidation",
        "type": "Boolean",
        "required": false,
        "description": "DisableSchemaValidation prevents the Helm upgrade action from validating\nthe values against the JSON Schema."
      },
      {
        "name": "disableTakeOwnership",
        "type": "Boolean",
        "required": false,
        "description": "DisableTakeOwnership disables taking ownership of existing resources\nduring the Helm upgrade action. Defaults to false."
      },
      {
        "name": "disableWait",
        "type": "Boolean",
        "required": false,
        "description": "DisableWait disables the waiting for resources to be ready after a Helm\nupgrade has been performed."
      },
      {
        "name": "disableWaitForJobs",
        "type": "Boolean",
        "required": false,
        "description": "DisableWaitForJobs disables waiting for jobs to complete after a Helm\nupgrade has been performed."
      },
      {
        "name": "force",
        "type": "Boolean",
        "required": false,
        "description": "Force forces resource updates through a replacement strategy."
      },
      {
        "name": "preserveValues",
        "type": "Boolean",
        "required": false,
        "description": "PreserveValues will make Helm reuse the last release's values and merge in\noverrides from 'Values'. Setting this flag makes the HelmRelease\nnon-declarative."
      },
      {
        "name": "remediation",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeRemediationInput",
        "required": false
      },
      {
        "name": "timeout",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeTimeout",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeRemediationInput": {
    "kind": "input",
    "description": "Remediation holds the remediation configuration for when the Helm upgrade\naction for the HelmRelease fails. The default is to not perform any action.",
    "fields": [
      {
        "name": "ignoreTestFailures",
        "type": "Boolean",
        "required": false,
        "description": "IgnoreTestFailures tells the controller to skip remediation when the Helm\ntests are run after an upgrade action but fail.\nDefaults to 'Test.IgnoreFailures'."
      },
      {
        "name": "remediateLastFailure",
        "type": "Boolean",
        "required": false,
        "description": "RemediateLastFailure tells the controller to remediate the last failure, when\nno retries remain. Defaults to 'false' unless 'Retries' is greater than 0."
      },
      {
        "name": "retries",
        "type": "Int",
        "required": false,
        "description": "Retries is the number of retries that should be attempted on failures before\nbailing. Remediation, using 'Strategy', is performed between each attempt.\nDefaults to '0', a negative integer equals to unlimited retries."
      },
      {
        "name": "strategy",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeRemediationStrategy",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeRemediationStrategy": {
    "kind": "enum",
    "description": "Strategy to use for failure remediation. Defaults to 'rollback'.",
    "values": [
      {
        "name": "rollback"
      },
      {
        "name": "uninstall"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecUpgradeTimeout": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsInput": {
    "kind": "input",
    "description": "ValuesReference contains a reference to a resource containing Helm values,\nand optionally the key they can be found at.",
    "fields": [
      {
        "name": "kind",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsKind!",
        "required": true
      },
      {
        "name": "name",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsName!",
        "required": true,
        "description": "Name of the values referent. Should reside in the same namespace as the\nreferring resource."
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Optional marks this ValuesReference as optional. When set, a not found error\nfor the values reference is ignored, but any ValuesKey, TargetPath or\ntransient error will still result in a reconciliation failure."
      },
      {
        "name": "targetPath",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsTargetPath",
        "required": false
      },
      {
        "name": "valuesKey",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsValuesKey",
        "required": false
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsKind": {
    "kind": "enum",
    "description": "Kind of the values referent, valid values are ('Secret', 'ConfigMap').",
    "values": [
      {
        "name": "Secret"
      },
      {
        "name": "ConfigMap"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsName": {
    "kind": "scalar",
    "description": "Name of the values referent. Should reside in the same namespace as the\nreferring resource."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsTargetPath": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseSpecValuesFromItemsValuesKey": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsInput": {
    "kind": "input",
    "description": "Condition contains details for one aspect of the current state of this API Resource.",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "DateTime!",
        "required": true,
        "description": "lastTransitionTime is the last time the condition transitioned from one status to another.\nThis should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable."
      },
      {
        "name": "message",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsMessage!",
        "required": true,
        "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string."
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false,
        "description": "observedGeneration represents the .metadata.generation that the condition was set based upon.\nFor instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date\nwith respect to the current state of the instance."
      },
      {
        "name": "reason",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsReason!",
        "required": true
      },
      {
        "name": "status",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsStatus!",
        "required": true
      },
      {
        "name": "type",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsType!",
        "required": true
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsMessage": {
    "kind": "scalar",
    "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string."
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsStatus": {
    "kind": "enum",
    "description": "status of the condition, one of True, False, Unknown.",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusHistoryItemsInput": {
    "kind": "input",
    "description": "Snapshot captures a point-in-time copy of the status information for a Helm release,\nas managed by the controller.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion is the API version of the Snapshot.\nProvisional: when the calculation method of the Digest field is changed,\nthis field will be used to distinguish between the old and new methods."
      },
      {
        "name": "appVersion",
        "type": "String",
        "required": false,
        "description": "AppVersion is the chart app version of the release object in storage."
      },
      {
        "name": "chartName",
        "type": "String!",
        "required": true,
        "description": "ChartName is the chart name of the release object in storage."
      },
      {
        "name": "chartVersion",
        "type": "String!",
        "required": true,
        "description": "ChartVersion is the chart version of the release object in\nstorage."
      },
      {
        "name": "configDigest",
        "type": "String!",
        "required": true,
        "description": "ConfigDigest is the checksum of the config (better known as\n\"values\") of the release object in storage.\nIt has the format of `<algo>:<checksum>`."
      },
      {
        "name": "deleted",
        "type": "DateTime",
        "required": false,
        "description": "Deleted is when the release was deleted."
      },
      {
        "name": "digest",
        "type": "String!",
        "required": true,
        "description": "Digest is the checksum of the release object in storage.\nIt has the format of `<algo>:<checksum>`."
      },
      {
        "name": "firstDeployed",
        "type": "DateTime!",
        "required": true,
        "description": "FirstDeployed is when the release was first deployed."
      },
      {
        "name": "lastDeployed",
        "type": "DateTime!",
        "required": true,
        "description": "LastDeployed is when the release was last deployed."
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name is the name of the release."
      },
      {
        "name": "namespace",
        "type": "String!",
        "required": true,
        "description": "Namespace is the namespace the release is deployed to."
      },
      {
        "name": "ociDigest",
        "type": "String",
        "required": false,
        "description": "OCIDigest is the digest of the OCI artifact associated with the release."
      },
      {
        "name": "status",
        "type": "String!",
        "required": true,
        "description": "Status is the current state of the release."
      },
      {
        "name": "testHooks",
        "type": "JSON",
        "required": false
      },
      {
        "name": "version",
        "type": "Int!",
        "required": true,
        "description": "Version is the version of the release object in storage."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusInput": {
    "kind": "input",
    "description": "HelmReleaseStatus defines the observed state of a HelmRelease.",
    "fields": [
      {
        "name": "conditions",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseStatusConditionsItemsInput]",
        "required": false,
        "description": "Conditions holds the conditions for the HelmRelease."
      },
      {
        "name": "failures",
        "type": "BigInt",
        "required": false,
        "description": "Failures is the reconciliation failure count against the latest desired\nstate. It is reset after a successful reconciliation."
      },
      {
        "name": "helmChart",
        "type": "String",
        "required": false,
        "description": "HelmChart is the namespaced name of the HelmChart resource created by\nthe controller for the HelmRelease."
      },
      {
        "name": "history",
        "type": "[HelmToolkitFluxcdIoV2HelmReleaseStatusHistoryItemsInput]",
        "required": false,
        "description": "History holds the history of Helm releases performed for this HelmRelease\nup to the last successfully completed release."
      },
      {
        "name": "installFailures",
        "type": "BigInt",
        "required": false,
        "description": "InstallFailures is the install failure count against the latest desired\nstate. It is reset after a successful reconciliation."
      },
      {
        "name": "lastAttemptedConfigDigest",
        "type": "String",
        "required": false,
        "description": "LastAttemptedConfigDigest is the digest for the config (better known as\n\"values\") of the last reconciliation attempt."
      },
      {
        "name": "lastAttemptedGeneration",
        "type": "BigInt",
        "required": false,
        "description": "LastAttemptedGeneration is the last generation the controller attempted\nto reconcile."
      },
      {
        "name": "lastAttemptedReleaseAction",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusLastAttemptedReleaseAction",
        "required": false
      },
      {
        "name": "lastAttemptedRevision",
        "type": "String",
        "required": false,
        "description": "LastAttemptedRevision is the Source revision of the last reconciliation\nattempt. For OCIRepository  sources, the 12 first characters of the digest are\nappended to the chart version e.g. \"1.2.3+1234567890ab\"."
      },
      {
        "name": "lastAttemptedRevisionDigest",
        "type": "String",
        "required": false,
        "description": "LastAttemptedRevisionDigest is the digest of the last reconciliation attempt.\nThis is only set for OCIRepository sources."
      },
      {
        "name": "lastAttemptedValuesChecksum",
        "type": "String",
        "required": false,
        "description": "LastAttemptedValuesChecksum is the SHA1 checksum for the values of the last\nreconciliation attempt.\nDeprecated: Use LastAttemptedConfigDigest instead."
      },
      {
        "name": "lastHandledForceAt",
        "type": "String",
        "required": false,
        "description": "LastHandledForceAt holds the value of the most recent force request\nvalue, so a change of the annotation value can be detected."
      },
      {
        "name": "lastHandledReconcileAt",
        "type": "String",
        "required": false,
        "description": "LastHandledReconcileAt holds the value of the most recent\nreconcile request value, so a change of the annotation value\ncan be detected."
      },
      {
        "name": "lastHandledResetAt",
        "type": "String",
        "required": false,
        "description": "LastHandledResetAt holds the value of the most recent reset request\nvalue, so a change of the annotation value can be detected."
      },
      {
        "name": "lastReleaseRevision",
        "type": "Int",
        "required": false,
        "description": "LastReleaseRevision is the revision of the last successful Helm release.\nDeprecated: Use History instead."
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false,
        "description": "ObservedGeneration is the last observed generation."
      },
      {
        "name": "observedPostRenderersDigest",
        "type": "String",
        "required": false,
        "description": "ObservedPostRenderersDigest is the digest for the post-renderers of\nthe last successful reconciliation attempt."
      },
      {
        "name": "storageNamespace",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusStorageNamespace",
        "required": false,
        "description": "StorageNamespace is the namespace of the Helm release storage for the\ncurrent release."
      },
      {
        "name": "upgradeFailures",
        "type": "BigInt",
        "required": false,
        "description": "UpgradeFailures is the upgrade failure count against the latest desired\nstate. It is reset after a successful reconciliation."
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusLastAttemptedReleaseAction": {
    "kind": "enum",
    "description": "LastAttemptedReleaseAction is the last release action performed for this\nHelmRelease. It is used to determine the active remediation strategy.",
    "values": [
      {
        "name": "install"
      },
      {
        "name": "upgrade"
      }
    ]
  },
  "HelmToolkitFluxcdIoV2HelmReleaseStatusStorageNamespace": {
    "kind": "scalar",
    "description": "StorageNamespace is the namespace of the Helm release storage for the\ncurrent release."
  },
  "HelmV2HelmReleaseInput": {
    "kind": "input",
    "description": "HelmRelease is the Schema for the helmreleases API",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseSpecInput",
        "required": false
      },
      {
        "name": "status",
        "type": "HelmToolkitFluxcdIoV2HelmReleaseStatusInput",
        "required": false
      }
    ]
  },
  "ID": {
    "kind": "scalar",
    "description": "The `ID` scalar type represents a unique identifier, often used to refetch an object or as key for a cache. The ID type appears in a JSON response as a String; however, it is not intended to be human-readable. When expected as an input type, any string (such as `\"4\"`) or integer (such as `4`) input value will be accepted as an ID."
  },
  "IncludeArchivedOption": {
    "kind": "enum",
    "description": "Indicates whether archived items should be included in the results or not.",
    "values": [
      {
        "name": "NO",
        "description": "Exclude archived items."
      },
      {
        "name": "YES",
        "description": "Include archived items."
      },
      {
        "name": "EXCLUSIVELY",
        "description": "Only include archived items (i.e. exclude non-archived items)."
      },
      {
        "name": "INHERIT",
        "description": "If there is a parent GraphQL record and it is archived then this is equivalent to YES, in all other cases this is equivalent to NO."
      }
    ]
  },
  "Int": {
    "kind": "scalar",
    "description": "The `Int` scalar type represents non-fractional signed whole numeric values. Int can represent values between -(2^31) and 2^31 - 1."
  },
  "IntFilter": {
    "kind": "input",
    "description": "A filter to be used against Int fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Int",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Int",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Int",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Int",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Int!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Int!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "Int",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "Int",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "Int",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "Int",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "JSON": {
    "kind": "scalar",
    "description": "Represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf)."
  },
  "LegacyMigrationInput": {
    "kind": "input",
    "description": "Moves one legacy Unity builder release and its runtime releases into BuildToStream, one approved stage at a time.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1LegacyMigrationSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1LegacyMigrationStatusInput",
        "required": false
      }
    ]
  },
  "LfsRepositoryInput": {
    "kind": "input",
    "description": "Git LFS storage on the AppMana LFS server for one repository, independent of any BuildProject.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1LfsRepositorySpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1LfsRepositoryStatusInput",
        "required": false
      }
    ]
  },
  "machineryPkgApisMetaV1DeleteOptionsInput": {
    "kind": "input",
    "description": "DeleteOptions may be provided when deleting an API object.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "dryRun",
        "type": "[String]",
        "required": false,
        "description": "When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed"
      },
      {
        "name": "gracePeriodSeconds",
        "type": "BigInt",
        "required": false,
        "description": "The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately."
      },
      {
        "name": "ignoreStoreReadErrorWithClusterBreakingPotential",
        "type": "Boolean",
        "required": false,
        "description": "if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "orphanDependents",
        "type": "Boolean",
        "required": false,
        "description": "Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the \"orphan\" finalizer will be added to/removed from the object's finalizers list. Either this field or PropagationPolicy may be set, but not both."
      },
      {
        "name": "preconditions",
        "type": "machineryPkgApisMetaV1PreconditionsInput",
        "required": false
      },
      {
        "name": "propagationPolicy",
        "type": "String",
        "required": false,
        "description": "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground."
      }
    ]
  },
  "machineryPkgApisMetaV1FieldSelectorRequirementInput": {
    "kind": "input",
    "description": "FieldSelectorRequirement is a selector that contains values, a key, and an operator that relates the key and values.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the field selector key that the requirement applies to."
      },
      {
        "name": "operator",
        "type": "String!",
        "required": true,
        "description": "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. The list of operators may grow in the future."
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty."
      }
    ]
  },
  "machineryPkgApisMetaV1LabelSelectorRequirementInput": {
    "kind": "input",
    "description": "A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the label key that the selector applies to."
      },
      {
        "name": "operator",
        "type": "String!",
        "required": true,
        "description": "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist."
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch."
      }
    ]
  },
  "machineryPkgApisMetaV1ManagedFieldsEntryInput": {
    "kind": "input",
    "description": "ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the version of this resource that this field set applies to. The format is \"group/version\" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted."
      },
      {
        "name": "fieldsType",
        "type": "String",
        "required": false,
        "description": "FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: \"FieldsV1\""
      },
      {
        "name": "fieldsV1",
        "type": "JSON",
        "required": false
      },
      {
        "name": "manager",
        "type": "String",
        "required": false,
        "description": "Manager is an identifier of the workflow managing these fields."
      },
      {
        "name": "operation",
        "type": "String",
        "required": false,
        "description": "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'."
      },
      {
        "name": "subresource",
        "type": "String",
        "required": false,
        "description": "Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource."
      },
      {
        "name": "time",
        "type": "DateTime",
        "required": false,
        "description": "Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers."
      }
    ]
  },
  "machineryPkgApisMetaV1ObjectMetaInput": {
    "kind": "input",
    "description": "ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.",
    "fields": [
      {
        "name": "annotations",
        "type": "JSON",
        "required": false,
        "description": "Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations"
      },
      {
        "name": "creationTimestamp",
        "type": "DateTime",
        "required": false,
        "description": "Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers."
      },
      {
        "name": "deletionGracePeriodSeconds",
        "type": "BigInt",
        "required": false,
        "description": "Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only."
      },
      {
        "name": "deletionTimestamp",
        "type": "DateTime",
        "required": false,
        "description": "Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers."
      },
      {
        "name": "finalizers",
        "type": "[String]",
        "required": false,
        "description": "Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list."
      },
      {
        "name": "generateName",
        "type": "String",
        "required": false,
        "description": "GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency"
      },
      {
        "name": "generation",
        "type": "BigInt",
        "required": false,
        "description": "A sequence number representing a specific generation of the desired state. Populated by the system. Read-only."
      },
      {
        "name": "labels",
        "type": "JSON",
        "required": false,
        "description": "Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels"
      },
      {
        "name": "managedFields",
        "type": "[machineryPkgApisMetaV1ManagedFieldsEntryInput]",
        "required": false,
        "description": "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names"
      },
      {
        "name": "namespace",
        "type": "String",
        "required": false,
        "description": "Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the \"default\" namespace, but \"default\" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces"
      },
      {
        "name": "ownerReferences",
        "type": "[machineryPkgApisMetaV1OwnerReferenceInput]",
        "required": false,
        "description": "List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller."
      },
      {
        "name": "resourceVersion",
        "type": "String",
        "required": false,
        "description": "An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency"
      },
      {
        "name": "selfLink",
        "type": "String",
        "required": false,
        "description": "Deprecated: selfLink is a legacy read-only field that is no longer populated by the system."
      },
      {
        "name": "uid",
        "type": "String",
        "required": false,
        "description": "UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids"
      }
    ]
  },
  "machineryPkgApisMetaV1OwnerReferenceInput": {
    "kind": "input",
    "description": "OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String!",
        "required": true,
        "description": "API version of the referent."
      },
      {
        "name": "blockOwnerDeletion",
        "type": "Boolean",
        "required": false,
        "description": "If true, AND if the owner has the \"foregroundDeletion\" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs \"delete\" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned."
      },
      {
        "name": "controller",
        "type": "Boolean",
        "required": false,
        "description": "If true, this reference points to the managing controller."
      },
      {
        "name": "kind",
        "type": "String!",
        "required": true,
        "description": "Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names"
      },
      {
        "name": "uid",
        "type": "String!",
        "required": true,
        "description": "UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids"
      }
    ]
  },
  "machineryPkgApisMetaV1PreconditionsInput": {
    "kind": "input",
    "description": "Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.",
    "fields": [
      {
        "name": "resourceVersion",
        "type": "String",
        "required": false,
        "description": "Specifies the target ResourceVersion"
      },
      {
        "name": "uid",
        "type": "String",
        "required": false,
        "description": "Specifies the target UID."
      }
    ]
  },
  "MetadatumInput": {
    "kind": "input",
    "description": "An input for mutations affecting `Metadatum`",
    "fields": [
      {
        "name": "artifactId",
        "type": "String!",
        "required": true
      },
      {
        "name": "namespace",
        "type": "String!",
        "required": true
      },
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "content",
        "type": "String!",
        "required": true
      }
    ]
  },
  "MigrationInput": {
    "kind": "input",
    "description": "One run of a data migration. Kubernetes migrations are registered in the build-to-stream operator image and run by it as a Job under their own identity; Flyway migrations record the migration chart's PostgreSQL schema run. The spec is immutable: running a migration again is a new Migration, so every run stays in the history. Status carries no tenant data; the objects a run touched are in its ledger ConfigMap, readable by administrators only.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1MigrationSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1MigrationStatusInput",
        "required": false
      }
    ]
  },
  "ModerationRequestInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ModerationRequestSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ModerationRequestStatusInput",
        "required": false
      }
    ]
  },
  "NamespacedPlasticRepositoryStatusSuccess": {
    "kind": "enum",
    "description": "status of the condition, one of True, False, Unknown.",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "NonNegativeInt": {
    "kind": "scalar",
    "description": "Integers that will have a value of 0 or more."
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverSpecInterval": {
    "kind": "scalar"
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverSpecResourcesItemsKind": {
    "kind": "enum",
    "description": "Kind of the referent",
    "values": [
      {
        "name": "Bucket"
      },
      {
        "name": "GitRepository"
      },
      {
        "name": "Kustomization"
      },
      {
        "name": "HelmRelease"
      },
      {
        "name": "HelmChart"
      },
      {
        "name": "HelmRepository"
      },
      {
        "name": "ImageRepository"
      },
      {
        "name": "ImagePolicy"
      },
      {
        "name": "ImageUpdateAutomation"
      },
      {
        "name": "OCIRepository"
      }
    ]
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverSpecResourcesItemsName": {
    "kind": "scalar",
    "description": "Name of the referent\nIf multiple resources are targeted `*` may be set."
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverSpecResourcesItemsNamespace": {
    "kind": "scalar",
    "description": "Namespace of the referent"
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverSpecType": {
    "kind": "enum",
    "description": "Type of webhook sender, used to determine\nthe validation procedure and payload deserialization.",
    "values": [
      {
        "name": "generic"
      },
      {
        "name": "generic_hmac"
      },
      {
        "name": "github"
      },
      {
        "name": "gitlab"
      },
      {
        "name": "bitbucket"
      },
      {
        "name": "harbor"
      },
      {
        "name": "dockerhub"
      },
      {
        "name": "quay"
      },
      {
        "name": "gcr"
      },
      {
        "name": "nexus"
      },
      {
        "name": "acr"
      },
      {
        "name": "cdevents"
      }
    ]
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverStatusConditionsItemsMessage": {
    "kind": "scalar",
    "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string."
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverStatusConditionsItemsStatus": {
    "kind": "enum",
    "description": "status of the condition, one of True, False, Unknown.",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "NotificationToolkitFluxcdIoV1NamespacedReceiverStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "Permission": {
    "kind": "enum",
    "values": [
      {
        "name": "ADD_CREATIVE"
      },
      {
        "name": "REMOVE_CREATIVE"
      },
      {
        "name": "NEW_BUILD"
      },
      {
        "name": "ADD_MEMBER"
      },
      {
        "name": "REMOVE_MEMBER"
      },
      {
        "name": "MANAGE_ROLES"
      },
      {
        "name": "DELETE_PROJECT"
      },
      {
        "name": "MANAGE_ENV_VARS"
      },
      {
        "name": "CHANGE_VISIBILITY"
      },
      {
        "name": "ADMIN"
      },
      {
        "name": "VIEW"
      },
      {
        "name": "DEVELOP"
      },
      {
        "name": "MANAGE_FACEBOOK"
      },
      {
        "name": "ANALYTICS"
      }
    ]
  },
  "PermissionFilter": {
    "kind": "input",
    "description": "A filter to be used against Permission fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "Permission",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "Permission",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "Permission",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "Permission",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[Permission!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[Permission!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "Permission",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "Permission",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "Permission",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "Permission",
        "required": false,
        "description": "Greater than or equal to the specified value."
      }
    ]
  },
  "PermissionInfoFilter": {
    "kind": "input",
    "description": "A filter to be used against `PermissionInfo` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "PermissionFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "description",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `description` field."
      },
      {
        "name": "rolePermissionsByPermission",
        "type": "PermissionInfoToManyRolePermissionFilter",
        "required": false,
        "description": "Filter by the object’s `rolePermissionsByPermission` relation."
      },
      {
        "name": "rolePermissionsByPermissionExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `rolePermissionsByPermission` exist."
      },
      {
        "name": "and",
        "type": "[PermissionInfoFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[PermissionInfoFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "PermissionInfoFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "PermissionInfoToManyRolePermissionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `RolePermission` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "Every related `RolePermission` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "Some related `RolePermission` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "No related `RolePermission` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "PermissionUpdateInput": {
    "kind": "input",
    "description": "An input for mutations affecting `PermissionUpdate`",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false
      },
      {
        "name": "has",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "PlatformFilter": {
    "kind": "input",
    "description": "A filter to be used against `Platform` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "mobile",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `mobile` field."
      },
      {
        "name": "color",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `color` field."
      },
      {
        "name": "sessionsByPlatform",
        "type": "PlatformToManySessionFilter",
        "required": false,
        "description": "Filter by the object’s `sessionsByPlatform` relation."
      },
      {
        "name": "sessionsByPlatformExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `sessionsByPlatform` exist."
      },
      {
        "name": "and",
        "type": "[PlatformFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[PlatformFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "PlatformFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "PlatformToManySessionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Session` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "SessionFilter",
        "required": false,
        "description": "Every related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "SessionFilter",
        "required": false,
        "description": "Some related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "SessionFilter",
        "required": false,
        "description": "No related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "PlayerOriginInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1PlayerOriginSpecInput!",
        "required": true
      }
    ]
  },
  "PositiveInt": {
    "kind": "scalar",
    "description": "Integers that will have a value greater than 0."
  },
  "ProfilePictureFilter": {
    "kind": "input",
    "description": "A filter to be used against `ProfilePicture` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "url",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `url` field."
      },
      {
        "name": "zoom",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `zoom` field."
      },
      {
        "name": "offsetX",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `offsetX` field."
      },
      {
        "name": "offsetY",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `offsetY` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[ProfilePictureFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[ProfilePictureFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "ProfilePictureFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "ProjectAdoptionInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ProjectAdoptionSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ProjectAdoptionStatusInput",
        "required": false
      }
    ]
  },
  "ProjectCondition": {
    "kind": "input",
    "description": "A condition to be used against `Project` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "owner",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `owner` field."
      },
      {
        "name": "purpose",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `purpose` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "description",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `description` field."
      },
      {
        "name": "archivedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `archivedAt` field."
      },
      {
        "name": "watermark",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `watermark` field."
      },
      {
        "name": "concurrentUsers",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `concurrentUsers` field."
      },
      {
        "name": "idleSessions",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `idleSessions` field."
      },
      {
        "name": "dynamicIdleSessions",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `dynamicIdleSessions` field."
      },
      {
        "name": "limitSessions",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `limitSessions` field."
      },
      {
        "name": "streamLatency",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `streamLatency` field."
      },
      {
        "name": "instanceType",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `instanceType` field."
      },
      {
        "name": "maxResolution",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `maxResolution` field."
      },
      {
        "name": "maxBandwidth",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `maxBandwidth` field."
      },
      {
        "name": "maxSessionDuration",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `maxSessionDuration` field."
      },
      {
        "name": "maxIdleTime",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `maxIdleTime` field."
      },
      {
        "name": "maxHoldTime",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `maxHoldTime` field."
      },
      {
        "name": "thousandSessions",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `thousandSessions` field."
      },
      {
        "name": "sessionPercent",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `sessionPercent` field."
      },
      {
        "name": "freeMinutes",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `freeMinutes` field."
      },
      {
        "name": "minutesPercent",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `minutesPercent` field."
      }
    ]
  },
  "ProjectFilter": {
    "kind": "input",
    "description": "A filter to be used against `Project` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "owner",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `owner` field."
      },
      {
        "name": "purpose",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `purpose` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "description",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `description` field."
      },
      {
        "name": "archivedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `archivedAt` field."
      },
      {
        "name": "watermark",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `watermark` field."
      },
      {
        "name": "concurrentUsers",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `concurrentUsers` field."
      },
      {
        "name": "idleSessions",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `idleSessions` field."
      },
      {
        "name": "dynamicIdleSessions",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `dynamicIdleSessions` field."
      },
      {
        "name": "limitSessions",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `limitSessions` field."
      },
      {
        "name": "streamLatency",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `streamLatency` field."
      },
      {
        "name": "instanceType",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `instanceType` field."
      },
      {
        "name": "maxResolution",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `maxResolution` field."
      },
      {
        "name": "maxBandwidth",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `maxBandwidth` field."
      },
      {
        "name": "maxSessionDuration",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `maxSessionDuration` field."
      },
      {
        "name": "maxIdleTime",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `maxIdleTime` field."
      },
      {
        "name": "maxHoldTime",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `maxHoldTime` field."
      },
      {
        "name": "thousandSessions",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `thousandSessions` field."
      },
      {
        "name": "sessionPercent",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `sessionPercent` field."
      },
      {
        "name": "freeMinutes",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `freeMinutes` field."
      },
      {
        "name": "minutesPercent",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `minutesPercent` field."
      },
      {
        "name": "projectMembershipsByProjectId",
        "type": "ProjectToManyProjectMembershipFilter",
        "required": false,
        "description": "Filter by the object’s `projectMembershipsByProjectId` relation."
      },
      {
        "name": "projectMembershipsByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `projectMembershipsByProjectId` exist."
      },
      {
        "name": "creativesByProjectId",
        "type": "ProjectToManyCreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativesByProjectId` relation."
      },
      {
        "name": "creativesByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `creativesByProjectId` exist."
      },
      {
        "name": "rolesByProjectId",
        "type": "ProjectToManyRoleFilter",
        "required": false,
        "description": "Filter by the object’s `rolesByProjectId` relation."
      },
      {
        "name": "rolesByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `rolesByProjectId` exist."
      },
      {
        "name": "adSetsByProjectId",
        "type": "ProjectToManyAdSetFilter",
        "required": false,
        "description": "Filter by the object’s `adSetsByProjectId` relation."
      },
      {
        "name": "adSetsByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `adSetsByProjectId` exist."
      },
      {
        "name": "associatedCampaignsByProjectId",
        "type": "ProjectToManyAssociatedCampaignFilter",
        "required": false,
        "description": "Filter by the object’s `associatedCampaignsByProjectId` relation."
      },
      {
        "name": "associatedCampaignsByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `associatedCampaignsByProjectId` exist."
      },
      {
        "name": "budgetsByProjectId",
        "type": "ProjectToManyBudgetFilter",
        "required": false,
        "description": "Filter by the object’s `budgetsByProjectId` relation."
      },
      {
        "name": "budgetsByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `budgetsByProjectId` exist."
      },
      {
        "name": "regionStreamingSettingsByProjectId",
        "type": "ProjectToManyRegionStreamingSettingFilter",
        "required": false,
        "description": "Filter by the object’s `regionStreamingSettingsByProjectId` relation."
      },
      {
        "name": "regionStreamingSettingsByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `regionStreamingSettingsByProjectId` exist."
      },
      {
        "name": "storageSettingsByProjectId",
        "type": "ProjectToManyStorageSettingFilter",
        "required": false,
        "description": "Filter by the object’s `storageSettingsByProjectId` relation."
      },
      {
        "name": "storageSettingsByProjectIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `storageSettingsByProjectId` exist."
      },
      {
        "name": "userEntityByOwner",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByOwner` relation."
      },
      {
        "name": "userEntityByOwnerExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `userEntityByOwner` exists."
      },
      {
        "name": "and",
        "type": "[ProjectFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[ProjectFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "ProjectFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "ProjectMembershipCondition": {
    "kind": "input",
    "description": "A condition to be used against `ProjectMembership` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "joinedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `joinedAt` field."
      },
      {
        "name": "roleId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `roleId` field."
      }
    ]
  },
  "ProjectMembershipFilter": {
    "kind": "input",
    "description": "A filter to be used against `ProjectMembership` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "joinedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `joinedAt` field."
      },
      {
        "name": "roleId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `roleId` field."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "roleByRoleId",
        "type": "RoleFilter",
        "required": false,
        "description": "Filter by the object’s `roleByRoleId` relation."
      },
      {
        "name": "roleByRoleIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `roleByRoleId` exists."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[ProjectMembershipFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[ProjectMembershipFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "ProjectMembershipPatch": {
    "kind": "input",
    "description": "Represents an update to a `ProjectMembership`. Fields that are set will be updated.",
    "fields": [
      {
        "name": "roleId",
        "type": "BigInt",
        "required": false
      }
    ]
  },
  "ProjectMembershipsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `ProjectMembership`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "JOINED_AT_ASC"
      },
      {
        "name": "JOINED_AT_DESC"
      },
      {
        "name": "ROLE_ID_ASC"
      },
      {
        "name": "ROLE_ID_DESC"
      }
    ]
  },
  "ProjectsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Project`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "OWNER_ASC"
      },
      {
        "name": "OWNER_DESC"
      },
      {
        "name": "PURPOSE_ASC"
      },
      {
        "name": "PURPOSE_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "DESCRIPTION_ASC"
      },
      {
        "name": "DESCRIPTION_DESC"
      },
      {
        "name": "ARCHIVED_AT_ASC"
      },
      {
        "name": "ARCHIVED_AT_DESC"
      },
      {
        "name": "WATERMARK_ASC"
      },
      {
        "name": "WATERMARK_DESC"
      },
      {
        "name": "CONCURRENT_USERS_ASC"
      },
      {
        "name": "CONCURRENT_USERS_DESC"
      },
      {
        "name": "IDLE_SESSIONS_ASC"
      },
      {
        "name": "IDLE_SESSIONS_DESC"
      },
      {
        "name": "DYNAMIC_IDLE_SESSIONS_ASC"
      },
      {
        "name": "DYNAMIC_IDLE_SESSIONS_DESC"
      },
      {
        "name": "LIMIT_SESSIONS_ASC"
      },
      {
        "name": "LIMIT_SESSIONS_DESC"
      },
      {
        "name": "STREAM_LATENCY_ASC"
      },
      {
        "name": "STREAM_LATENCY_DESC"
      },
      {
        "name": "INSTANCE_TYPE_ASC"
      },
      {
        "name": "INSTANCE_TYPE_DESC"
      },
      {
        "name": "MAX_RESOLUTION_ASC"
      },
      {
        "name": "MAX_RESOLUTION_DESC"
      },
      {
        "name": "MAX_BANDWIDTH_ASC"
      },
      {
        "name": "MAX_BANDWIDTH_DESC"
      },
      {
        "name": "MAX_SESSION_DURATION_ASC"
      },
      {
        "name": "MAX_SESSION_DURATION_DESC"
      },
      {
        "name": "MAX_IDLE_TIME_ASC"
      },
      {
        "name": "MAX_IDLE_TIME_DESC"
      },
      {
        "name": "MAX_HOLD_TIME_ASC"
      },
      {
        "name": "MAX_HOLD_TIME_DESC"
      },
      {
        "name": "THOUSAND_SESSIONS_ASC"
      },
      {
        "name": "THOUSAND_SESSIONS_DESC"
      },
      {
        "name": "SESSION_PERCENT_ASC"
      },
      {
        "name": "SESSION_PERCENT_DESC"
      },
      {
        "name": "FREE_MINUTES_ASC"
      },
      {
        "name": "FREE_MINUTES_DESC"
      },
      {
        "name": "MINUTES_PERCENT_ASC"
      },
      {
        "name": "MINUTES_PERCENT_DESC"
      }
    ]
  },
  "ProjectToManyAdSetFilter": {
    "kind": "input",
    "description": "A filter to be used against many `AdSet` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "AdSetFilter",
        "required": false,
        "description": "Every related `AdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "AdSetFilter",
        "required": false,
        "description": "Some related `AdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "AdSetFilter",
        "required": false,
        "description": "No related `AdSet` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyAssociatedCampaignFilter": {
    "kind": "input",
    "description": "A filter to be used against many `AssociatedCampaign` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "AssociatedCampaignFilter",
        "required": false,
        "description": "Every related `AssociatedCampaign` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "AssociatedCampaignFilter",
        "required": false,
        "description": "Some related `AssociatedCampaign` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "AssociatedCampaignFilter",
        "required": false,
        "description": "No related `AssociatedCampaign` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyBudgetFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Budget` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "BudgetFilter",
        "required": false,
        "description": "Every related `Budget` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "BudgetFilter",
        "required": false,
        "description": "Some related `Budget` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "BudgetFilter",
        "required": false,
        "description": "No related `Budget` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyCreativeFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Creative` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "CreativeFilter",
        "required": false,
        "description": "Every related `Creative` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "CreativeFilter",
        "required": false,
        "description": "Some related `Creative` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "CreativeFilter",
        "required": false,
        "description": "No related `Creative` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyProjectMembershipFilter": {
    "kind": "input",
    "description": "A filter to be used against many `ProjectMembership` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Every related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Some related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "No related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyRegionStreamingSettingFilter": {
    "kind": "input",
    "description": "A filter to be used against many `RegionStreamingSetting` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "Every related `RegionStreamingSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "Some related `RegionStreamingSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "No related `RegionStreamingSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyRoleFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Role` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "RoleFilter",
        "required": false,
        "description": "Every related `Role` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "RoleFilter",
        "required": false,
        "description": "Some related `Role` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "RoleFilter",
        "required": false,
        "description": "No related `Role` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectToManyStorageSettingFilter": {
    "kind": "input",
    "description": "A filter to be used against many `StorageSetting` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "Every related `StorageSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "Some related `StorageSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "No related `StorageSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "ProjectTransferAcceptanceInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ProjectTransferAcceptanceSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ProjectTransferAcceptanceStatusInput",
        "required": false
      }
    ]
  },
  "ProjectTransferInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1ProjectTransferSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1ProjectTransferStatusInput",
        "required": false
      }
    ]
  },
  "PromQueryType": {
    "kind": "enum",
    "values": [
      {
        "name": "CUMULATIVE_VISITORS"
      },
      {
        "name": "AVERAGE_SESSION_LENGTH"
      },
      {
        "name": "SESSION_DURATION_HISTOGRAM"
      },
      {
        "name": "VISITORS_BY_TIME_FRAME"
      }
    ]
  },
  "RegionCondition": {
    "kind": "input",
    "description": "A condition to be used against `Region` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "awsName",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `awsName` field."
      },
      {
        "name": "displayName",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `displayName` field."
      },
      {
        "name": "latitude",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `latitude` field."
      },
      {
        "name": "longitude",
        "type": "Float",
        "required": false,
        "description": "Checks for equality with the object’s `longitude` field."
      }
    ]
  },
  "RegionFilter": {
    "kind": "input",
    "description": "A filter to be used against `Region` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "awsName",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `awsName` field."
      },
      {
        "name": "displayName",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `displayName` field."
      },
      {
        "name": "latitude",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `latitude` field."
      },
      {
        "name": "longitude",
        "type": "FloatFilter",
        "required": false,
        "description": "Filter by the object’s `longitude` field."
      },
      {
        "name": "regionStreamingSettingsByRegion",
        "type": "RegionToManyRegionStreamingSettingFilter",
        "required": false,
        "description": "Filter by the object’s `regionStreamingSettingsByRegion` relation."
      },
      {
        "name": "regionStreamingSettingsByRegionExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `regionStreamingSettingsByRegion` exist."
      },
      {
        "name": "sessionsByRegion",
        "type": "RegionToManySessionFilter",
        "required": false,
        "description": "Filter by the object’s `sessionsByRegion` relation."
      },
      {
        "name": "sessionsByRegionExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `sessionsByRegion` exist."
      },
      {
        "name": "and",
        "type": "[RegionFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[RegionFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "RegionFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "RegionsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Region`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "AWS_NAME_ASC"
      },
      {
        "name": "AWS_NAME_DESC"
      },
      {
        "name": "DISPLAY_NAME_ASC"
      },
      {
        "name": "DISPLAY_NAME_DESC"
      },
      {
        "name": "LATITUDE_ASC"
      },
      {
        "name": "LATITUDE_DESC"
      },
      {
        "name": "LONGITUDE_ASC"
      },
      {
        "name": "LONGITUDE_DESC"
      }
    ]
  },
  "RegionStreamingSettingCondition": {
    "kind": "input",
    "description": "A condition to be used against `RegionStreamingSetting` object types. All fields\nare tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "region",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `region` field."
      },
      {
        "name": "enabled",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `enabled` field."
      },
      {
        "name": "idleSessions",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `idleSessions` field."
      },
      {
        "name": "maxSessions",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `maxSessions` field."
      }
    ]
  },
  "RegionStreamingSettingFilter": {
    "kind": "input",
    "description": "A filter to be used against `RegionStreamingSetting` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "region",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `region` field."
      },
      {
        "name": "enabled",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `enabled` field."
      },
      {
        "name": "idleSessions",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `idleSessions` field."
      },
      {
        "name": "maxSessions",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `maxSessions` field."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "regionByRegion",
        "type": "RegionFilter",
        "required": false,
        "description": "Filter by the object’s `regionByRegion` relation."
      },
      {
        "name": "and",
        "type": "[RegionStreamingSettingFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[RegionStreamingSettingFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "RegionStreamingSettingsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `RegionStreamingSetting`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "REGION_ASC"
      },
      {
        "name": "REGION_DESC"
      },
      {
        "name": "ENABLED_ASC"
      },
      {
        "name": "ENABLED_DESC"
      },
      {
        "name": "IDLE_SESSIONS_ASC"
      },
      {
        "name": "IDLE_SESSIONS_DESC"
      },
      {
        "name": "MAX_SESSIONS_ASC"
      },
      {
        "name": "MAX_SESSIONS_DESC"
      }
    ]
  },
  "RegionToManyRegionStreamingSettingFilter": {
    "kind": "input",
    "description": "A filter to be used against many `RegionStreamingSetting` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "Every related `RegionStreamingSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "Some related `RegionStreamingSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "RegionStreamingSettingFilter",
        "required": false,
        "description": "No related `RegionStreamingSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "RegionToManySessionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Session` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "SessionFilter",
        "required": false,
        "description": "Every related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "SessionFilter",
        "required": false,
        "description": "Some related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "SessionFilter",
        "required": false,
        "description": "No related `Session` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "RemoveMemberInput": {
    "kind": "input",
    "description": "All input for the `removeMember` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "idUser",
        "type": "String",
        "required": false
      },
      {
        "name": "idProject",
        "type": "BigInt",
        "required": false
      }
    ]
  },
  "RoleCondition": {
    "kind": "input",
    "description": "A condition to be used against `Role` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "isAdmin",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `isAdmin` field."
      }
    ]
  },
  "RoleFilter": {
    "kind": "input",
    "description": "A filter to be used against `Role` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "isAdmin",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `isAdmin` field."
      },
      {
        "name": "projectMembershipsByRoleId",
        "type": "RoleToManyProjectMembershipFilter",
        "required": false,
        "description": "Filter by the object’s `projectMembershipsByRoleId` relation."
      },
      {
        "name": "projectMembershipsByRoleIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `projectMembershipsByRoleId` exist."
      },
      {
        "name": "rolePermissionsByRoleId",
        "type": "RoleToManyRolePermissionFilter",
        "required": false,
        "description": "Filter by the object’s `rolePermissionsByRoleId` relation."
      },
      {
        "name": "rolePermissionsByRoleIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `rolePermissionsByRoleId` exist."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "and",
        "type": "[RoleFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[RoleFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "RoleFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "RoleInput": {
    "kind": "input",
    "description": "An input for mutations affecting `Role`",
    "fields": [
      {
        "name": "projectId",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "isAdmin",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "RolePatch": {
    "kind": "input",
    "description": "Represents an update to a `Role`. Fields that are set will be updated.",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false
      },
      {
        "name": "isAdmin",
        "type": "Boolean",
        "required": false
      }
    ]
  },
  "RolePermissionCondition": {
    "kind": "input",
    "description": "A condition to be used against `RolePermission` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "roleId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `roleId` field."
      },
      {
        "name": "permission",
        "type": "Permission",
        "required": false,
        "description": "Checks for equality with the object’s `permission` field."
      },
      {
        "name": "has",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `has` field."
      }
    ]
  },
  "RolePermissionFilter": {
    "kind": "input",
    "description": "A filter to be used against `RolePermission` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "roleId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `roleId` field."
      },
      {
        "name": "permission",
        "type": "PermissionFilter",
        "required": false,
        "description": "Filter by the object’s `permission` field."
      },
      {
        "name": "has",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `has` field."
      },
      {
        "name": "permissionInfoByPermission",
        "type": "PermissionInfoFilter",
        "required": false,
        "description": "Filter by the object’s `permissionInfoByPermission` relation."
      },
      {
        "name": "roleByRoleId",
        "type": "RoleFilter",
        "required": false,
        "description": "Filter by the object’s `roleByRoleId` relation."
      },
      {
        "name": "roleByRoleIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `roleByRoleId` exists."
      },
      {
        "name": "and",
        "type": "[RolePermissionFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[RolePermissionFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "RolePermissionsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `RolePermission`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "ROLE_ID_ASC"
      },
      {
        "name": "ROLE_ID_DESC"
      },
      {
        "name": "PERMISSION_ASC"
      },
      {
        "name": "PERMISSION_DESC"
      },
      {
        "name": "HAS_ASC"
      },
      {
        "name": "HAS_DESC"
      }
    ]
  },
  "RolesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Role`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "IS_ADMIN_ASC"
      },
      {
        "name": "IS_ADMIN_DESC"
      }
    ]
  },
  "RoleToManyProjectMembershipFilter": {
    "kind": "input",
    "description": "A filter to be used against many `ProjectMembership` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Every related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Some related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "No related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "RoleToManyRolePermissionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `RolePermission` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "Every related `RolePermission` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "Some related `RolePermission` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "RolePermissionFilter",
        "required": false,
        "description": "No related `RolePermission` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "SessionCondition": {
    "kind": "input",
    "description": "A condition to be used against `Session` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      },
      {
        "name": "region",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `region` field."
      },
      {
        "name": "startedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `startedAt` field."
      },
      {
        "name": "loadedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `loadedAt` field."
      },
      {
        "name": "endedAt",
        "type": "Datetime",
        "required": false,
        "description": "Checks for equality with the object’s `endedAt` field."
      },
      {
        "name": "avgPing",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `avgPing` field."
      },
      {
        "name": "platform",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `platform` field."
      },
      {
        "name": "browser",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `browser` field."
      }
    ]
  },
  "SessionFilter": {
    "kind": "input",
    "description": "A filter to be used against `Session` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "region",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `region` field."
      },
      {
        "name": "startedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `startedAt` field."
      },
      {
        "name": "loadedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `loadedAt` field."
      },
      {
        "name": "endedAt",
        "type": "DatetimeFilter",
        "required": false,
        "description": "Filter by the object’s `endedAt` field."
      },
      {
        "name": "avgPing",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `avgPing` field."
      },
      {
        "name": "platform",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `platform` field."
      },
      {
        "name": "browser",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `browser` field."
      },
      {
        "name": "generatedStillsBySession",
        "type": "SessionToManyGeneratedStillFilter",
        "required": false,
        "description": "Filter by the object’s `generatedStillsBySession` relation."
      },
      {
        "name": "generatedStillsBySessionExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `generatedStillsBySession` exist."
      },
      {
        "name": "browserByBrowser",
        "type": "BrowserFilter",
        "required": false,
        "description": "Filter by the object’s `browserByBrowser` relation."
      },
      {
        "name": "browserByBrowserExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `browserByBrowser` exists."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "platformByPlatform",
        "type": "PlatformFilter",
        "required": false,
        "description": "Filter by the object’s `platformByPlatform` relation."
      },
      {
        "name": "platformByPlatformExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `platformByPlatform` exists."
      },
      {
        "name": "regionByRegion",
        "type": "RegionFilter",
        "required": false,
        "description": "Filter by the object’s `regionByRegion` relation."
      },
      {
        "name": "and",
        "type": "[SessionFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[SessionFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "SessionFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "SessionsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Session`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      },
      {
        "name": "REGION_ASC"
      },
      {
        "name": "REGION_DESC"
      },
      {
        "name": "STARTED_AT_ASC"
      },
      {
        "name": "STARTED_AT_DESC"
      },
      {
        "name": "LOADED_AT_ASC"
      },
      {
        "name": "LOADED_AT_DESC"
      },
      {
        "name": "ENDED_AT_ASC"
      },
      {
        "name": "ENDED_AT_DESC"
      },
      {
        "name": "AVG_PING_ASC"
      },
      {
        "name": "AVG_PING_DESC"
      },
      {
        "name": "PLATFORM_ASC"
      },
      {
        "name": "PLATFORM_DESC"
      },
      {
        "name": "BROWSER_ASC"
      },
      {
        "name": "BROWSER_DESC"
      }
    ]
  },
  "SessionToManyGeneratedStillFilter": {
    "kind": "input",
    "description": "A filter to be used against many `GeneratedStill` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "Every related `GeneratedStill` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "Some related `GeneratedStill` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "No related `GeneratedStill` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "SetMetadataInput": {
    "kind": "input",
    "description": "All input for the `setMetadata` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "artifact",
        "type": "String",
        "required": false
      },
      {
        "name": "allMetadata",
        "type": "[MetadatumInput]",
        "required": false
      }
    ]
  },
  "SetPermissionsInput": {
    "kind": "input",
    "description": "All input for the `setPermissions` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "updates",
        "type": "[PermissionUpdateInput]",
        "required": false
      }
    ]
  },
  "SignalingHostCredentialInput": {
    "kind": "input",
    "description": "A developer's request to host a stream for a StreamingDeployment from their own Unity editor or player. The operator issues a signaling host credential for an artifact ID unique to this request; deleting the request or the deployment revokes it.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1SignalingHostCredentialSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1SignalingHostCredentialStatusInput",
        "required": false
      }
    ]
  },
  "SourceCredentialBindingInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1SourceCredentialBindingSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1SourceCredentialBindingStatusInput",
        "required": false
      }
    ]
  },
  "SourceToolkitFluxcdIoV1GitRepositorySpecInterval": {
    "kind": "scalar"
  },
  "SourceToolkitFluxcdIoV1GitRepositorySpecProvider": {
    "kind": "enum",
    "description": "Provider used for authentication, can be 'azure', 'github', 'generic'.\nWhen not specified, defaults to 'generic'.",
    "values": [
      {
        "name": "generic"
      },
      {
        "name": "azure"
      },
      {
        "name": "github"
      }
    ]
  },
  "SourceToolkitFluxcdIoV1GitRepositorySpecTimeout": {
    "kind": "scalar"
  },
  "SourceToolkitFluxcdIoV1GitRepositorySpecUrl": {
    "kind": "scalar"
  },
  "SourceToolkitFluxcdIoV1GitRepositorySpecVerifyMode": {
    "kind": "enum",
    "description": "Mode specifies which Git object(s) should be verified.\n\nThe variants \"head\" and \"HEAD\" both imply the same thing, i.e. verify\nthe commit that the HEAD of the Git repository points to. The variant\n\"head\" solely exists to ensure backwards compatibility.",
    "values": [
      {
        "name": "head"
      },
      {
        "name": "HEAD"
      },
      {
        "name": "Tag"
      },
      {
        "name": "TagAndHEAD"
      }
    ]
  },
  "SourceToolkitFluxcdIoV1GitRepositoryStatusArtifactDigest": {
    "kind": "scalar"
  },
  "SourceToolkitFluxcdIoV1GitRepositoryStatusConditionsItemsMessage": {
    "kind": "scalar",
    "description": "message is a human readable message indicating details about the transition.\nThis may be an empty string."
  },
  "SourceToolkitFluxcdIoV1GitRepositoryStatusConditionsItemsReason": {
    "kind": "scalar"
  },
  "SourceToolkitFluxcdIoV1GitRepositoryStatusConditionsItemsStatus": {
    "kind": "enum",
    "description": "status of the condition, one of True, False, Unknown.",
    "values": [
      {
        "name": "True"
      },
      {
        "name": "False"
      },
      {
        "name": "Unknown"
      }
    ]
  },
  "SourceToolkitFluxcdIoV1GitRepositoryStatusConditionsItemsType": {
    "kind": "scalar"
  },
  "SourceToolkitFluxcdIoV1GitRepositoryStatusIncludedArtifactsItemsDigest": {
    "kind": "scalar"
  },
  "StillIsInAdSetCondition": {
    "kind": "input",
    "description": "A condition to be used against `StillIsInAdSet` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "generatedStillId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `generatedStillId` field."
      },
      {
        "name": "adSetId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `adSetId` field."
      }
    ]
  },
  "StillIsInAdSetFilter": {
    "kind": "input",
    "description": "A filter to be used against `StillIsInAdSet` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "generatedStillId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `generatedStillId` field."
      },
      {
        "name": "adSetId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `adSetId` field."
      },
      {
        "name": "adSetByAdSetId",
        "type": "AdSetFilter",
        "required": false,
        "description": "Filter by the object’s `adSetByAdSetId` relation."
      },
      {
        "name": "adSetByAdSetIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `adSetByAdSetId` exists."
      },
      {
        "name": "generatedStillByGeneratedStillId",
        "type": "GeneratedStillFilter",
        "required": false,
        "description": "Filter by the object’s `generatedStillByGeneratedStillId` relation."
      },
      {
        "name": "generatedStillByGeneratedStillIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `generatedStillByGeneratedStillId` exists."
      },
      {
        "name": "and",
        "type": "[StillIsInAdSetFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[StillIsInAdSetFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "StillIsInAdSetFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "StillIsInAdSetsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `StillIsInAdSet`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "GENERATED_STILL_ID_ASC"
      },
      {
        "name": "GENERATED_STILL_ID_DESC"
      },
      {
        "name": "AD_SET_ID_ASC"
      },
      {
        "name": "AD_SET_ID_DESC"
      }
    ]
  },
  "StorageCondition": {
    "kind": "input",
    "description": "A condition to be used against `Storage` object types. All fields are tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "defaultSize",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `defaultSize` field."
      },
      {
        "name": "description",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `description` field."
      }
    ]
  },
  "StorageFilter": {
    "kind": "input",
    "description": "A filter to be used against `Storage` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "defaultSize",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `defaultSize` field."
      },
      {
        "name": "description",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `description` field."
      },
      {
        "name": "storageRecordsByStorageType",
        "type": "StorageToManyStorageRecordFilter",
        "required": false,
        "description": "Filter by the object’s `storageRecordsByStorageType` relation."
      },
      {
        "name": "storageRecordsByStorageTypeExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `storageRecordsByStorageType` exist."
      },
      {
        "name": "storageSettingsByStorageType",
        "type": "StorageToManyStorageSettingFilter",
        "required": false,
        "description": "Filter by the object’s `storageSettingsByStorageType` relation."
      },
      {
        "name": "storageSettingsByStorageTypeExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `storageSettingsByStorageType` exist."
      },
      {
        "name": "and",
        "type": "[StorageFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[StorageFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "StorageFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "StorageRecordCondition": {
    "kind": "input",
    "description": "A condition to be used against `StorageRecord` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      },
      {
        "name": "storageType",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `storageType` field."
      },
      {
        "name": "size",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `size` field."
      }
    ]
  },
  "StorageRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against `StorageRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "storageType",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `storageType` field."
      },
      {
        "name": "size",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `size` field."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "storageByStorageType",
        "type": "StorageFilter",
        "required": false,
        "description": "Filter by the object’s `storageByStorageType` relation."
      },
      {
        "name": "and",
        "type": "[StorageRecordFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[StorageRecordFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "StorageRecordsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `StorageRecord`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      },
      {
        "name": "STORAGE_TYPE_ASC"
      },
      {
        "name": "STORAGE_TYPE_DESC"
      },
      {
        "name": "SIZE_ASC"
      },
      {
        "name": "SIZE_DESC"
      }
    ]
  },
  "StorageSettingCondition": {
    "kind": "input",
    "description": "A condition to be used against `StorageSetting` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `projectId` field."
      },
      {
        "name": "storageType",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `storageType` field."
      },
      {
        "name": "unlimited",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `unlimited` field."
      },
      {
        "name": "max",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `max` field."
      }
    ]
  },
  "StorageSettingFilter": {
    "kind": "input",
    "description": "A filter to be used against `StorageSetting` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "projectId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `projectId` field."
      },
      {
        "name": "storageType",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `storageType` field."
      },
      {
        "name": "unlimited",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `unlimited` field."
      },
      {
        "name": "max",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `max` field."
      },
      {
        "name": "projectByProjectId",
        "type": "ProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectByProjectId` relation."
      },
      {
        "name": "projectByProjectIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `projectByProjectId` exists."
      },
      {
        "name": "storageByStorageType",
        "type": "StorageFilter",
        "required": false,
        "description": "Filter by the object’s `storageByStorageType` relation."
      },
      {
        "name": "and",
        "type": "[StorageSettingFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[StorageSettingFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "StorageSettingsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `StorageSetting`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "PROJECT_ID_ASC"
      },
      {
        "name": "PROJECT_ID_DESC"
      },
      {
        "name": "STORAGE_TYPE_ASC"
      },
      {
        "name": "STORAGE_TYPE_DESC"
      },
      {
        "name": "UNLIMITED_ASC"
      },
      {
        "name": "UNLIMITED_DESC"
      },
      {
        "name": "MAX_ASC"
      },
      {
        "name": "MAX_DESC"
      }
    ]
  },
  "StoragesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `Storage`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "DEFAULT_SIZE_ASC"
      },
      {
        "name": "DEFAULT_SIZE_DESC"
      },
      {
        "name": "DESCRIPTION_ASC"
      },
      {
        "name": "DESCRIPTION_DESC"
      }
    ]
  },
  "StorageToManyStorageRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against many `StorageRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "Every related `StorageRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "Some related `StorageRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "StorageRecordFilter",
        "required": false,
        "description": "No related `StorageRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "StorageToManyStorageSettingFilter": {
    "kind": "input",
    "description": "A filter to be used against many `StorageSetting` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "Every related `StorageSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "Some related `StorageSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "StorageSettingFilter",
        "required": false,
        "description": "No related `StorageSetting` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "StoreAdSpendRecordsInput": {
    "kind": "input",
    "description": "All input for the `storeAdSpendRecords` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "records",
        "type": "[FbAdSpendRecordInputRecordInput]",
        "required": false
      }
    ]
  },
  "StoreBudgetRecordsInput": {
    "kind": "input",
    "description": "All input for the `storeBudgetRecords` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "records",
        "type": "[FbBudgetRecordInputRecordInput]",
        "required": false
      }
    ]
  },
  "StoreJsonBlobsInput": {
    "kind": "input",
    "description": "All input for the `storeJsonBlobs` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "records",
        "type": "[FbJsonBlobInputRecordInput]",
        "required": false
      }
    ]
  },
  "StreamingDeploymentInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1StreamingDeploymentSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1StreamingDeploymentStatusInput",
        "required": false
      }
    ]
  },
  "String": {
    "kind": "scalar",
    "description": "The `String` scalar type represents textual data, represented as UTF-8 character sequences. The String type is most often used by GraphQL to represent free-form human-readable text."
  },
  "StringFilter": {
    "kind": "input",
    "description": "A filter to be used against String fields. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "isNull",
        "type": "Boolean",
        "required": false,
        "description": "Is null (if `true` is specified) or is not null (if `false` is specified)."
      },
      {
        "name": "equalTo",
        "type": "String",
        "required": false,
        "description": "Equal to the specified value."
      },
      {
        "name": "notEqualTo",
        "type": "String",
        "required": false,
        "description": "Not equal to the specified value."
      },
      {
        "name": "distinctFrom",
        "type": "String",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "notDistinctFrom",
        "type": "String",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value."
      },
      {
        "name": "in",
        "type": "[String!]",
        "required": false,
        "description": "Included in the specified list."
      },
      {
        "name": "notIn",
        "type": "[String!]",
        "required": false,
        "description": "Not included in the specified list."
      },
      {
        "name": "lessThan",
        "type": "String",
        "required": false,
        "description": "Less than the specified value."
      },
      {
        "name": "lessThanOrEqualTo",
        "type": "String",
        "required": false,
        "description": "Less than or equal to the specified value."
      },
      {
        "name": "greaterThan",
        "type": "String",
        "required": false,
        "description": "Greater than the specified value."
      },
      {
        "name": "greaterThanOrEqualTo",
        "type": "String",
        "required": false,
        "description": "Greater than or equal to the specified value."
      },
      {
        "name": "includes",
        "type": "String",
        "required": false,
        "description": "Contains the specified string (case-sensitive)."
      },
      {
        "name": "notIncludes",
        "type": "String",
        "required": false,
        "description": "Does not contain the specified string (case-sensitive)."
      },
      {
        "name": "includesInsensitive",
        "type": "String",
        "required": false,
        "description": "Contains the specified string (case-insensitive)."
      },
      {
        "name": "notIncludesInsensitive",
        "type": "String",
        "required": false,
        "description": "Does not contain the specified string (case-insensitive)."
      },
      {
        "name": "startsWith",
        "type": "String",
        "required": false,
        "description": "Starts with the specified string (case-sensitive)."
      },
      {
        "name": "notStartsWith",
        "type": "String",
        "required": false,
        "description": "Does not start with the specified string (case-sensitive)."
      },
      {
        "name": "startsWithInsensitive",
        "type": "String",
        "required": false,
        "description": "Starts with the specified string (case-insensitive)."
      },
      {
        "name": "notStartsWithInsensitive",
        "type": "String",
        "required": false,
        "description": "Does not start with the specified string (case-insensitive)."
      },
      {
        "name": "endsWith",
        "type": "String",
        "required": false,
        "description": "Ends with the specified string (case-sensitive)."
      },
      {
        "name": "notEndsWith",
        "type": "String",
        "required": false,
        "description": "Does not end with the specified string (case-sensitive)."
      },
      {
        "name": "endsWithInsensitive",
        "type": "String",
        "required": false,
        "description": "Ends with the specified string (case-insensitive)."
      },
      {
        "name": "notEndsWithInsensitive",
        "type": "String",
        "required": false,
        "description": "Does not end with the specified string (case-insensitive)."
      },
      {
        "name": "like",
        "type": "String",
        "required": false,
        "description": "Matches the specified pattern (case-sensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters."
      },
      {
        "name": "notLike",
        "type": "String",
        "required": false,
        "description": "Does not match the specified pattern (case-sensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters."
      },
      {
        "name": "likeInsensitive",
        "type": "String",
        "required": false,
        "description": "Matches the specified pattern (case-insensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters."
      },
      {
        "name": "notLikeInsensitive",
        "type": "String",
        "required": false,
        "description": "Does not match the specified pattern (case-insensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters."
      },
      {
        "name": "equalToInsensitive",
        "type": "String",
        "required": false,
        "description": "Equal to the specified value (case-insensitive)."
      },
      {
        "name": "notEqualToInsensitive",
        "type": "String",
        "required": false,
        "description": "Not equal to the specified value (case-insensitive)."
      },
      {
        "name": "distinctFromInsensitive",
        "type": "String",
        "required": false,
        "description": "Not equal to the specified value, treating null like an ordinary value (case-insensitive)."
      },
      {
        "name": "notDistinctFromInsensitive",
        "type": "String",
        "required": false,
        "description": "Equal to the specified value, treating null like an ordinary value (case-insensitive)."
      },
      {
        "name": "inInsensitive",
        "type": "[String!]",
        "required": false,
        "description": "Included in the specified list (case-insensitive)."
      },
      {
        "name": "notInInsensitive",
        "type": "[String!]",
        "required": false,
        "description": "Not included in the specified list (case-insensitive)."
      },
      {
        "name": "lessThanInsensitive",
        "type": "String",
        "required": false,
        "description": "Less than the specified value (case-insensitive)."
      },
      {
        "name": "lessThanOrEqualToInsensitive",
        "type": "String",
        "required": false,
        "description": "Less than or equal to the specified value (case-insensitive)."
      },
      {
        "name": "greaterThanInsensitive",
        "type": "String",
        "required": false,
        "description": "Greater than the specified value (case-insensitive)."
      },
      {
        "name": "greaterThanOrEqualToInsensitive",
        "type": "String",
        "required": false,
        "description": "Greater than or equal to the specified value (case-insensitive)."
      }
    ]
  },
  "StripeInfoFilter": {
    "kind": "input",
    "description": "A filter to be used against `StripeInfo` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "customerId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `customerId` field."
      },
      {
        "name": "paymentInfoId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `paymentInfoId` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[StripeInfoFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[StripeInfoFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "StripeInfoFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "StripeInfoInput": {
    "kind": "input",
    "description": "An input for mutations affecting `StripeInfo`",
    "fields": [
      {
        "name": "userId",
        "type": "String!",
        "required": true
      },
      {
        "name": "customerId",
        "type": "String",
        "required": false
      },
      {
        "name": "paymentInfoId",
        "type": "String",
        "required": false
      }
    ]
  },
  "StripeInfoPatch": {
    "kind": "input",
    "description": "Represents an update to a `StripeInfo`. Fields that are set will be updated.",
    "fields": [
      {
        "name": "userId",
        "type": "String",
        "required": false
      },
      {
        "name": "customerId",
        "type": "String",
        "required": false
      },
      {
        "name": "paymentInfoId",
        "type": "String",
        "required": false
      }
    ]
  },
  "StripeInfosOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `StripeInfo`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "CUSTOMER_ID_ASC"
      },
      {
        "name": "CUSTOMER_ID_DESC"
      },
      {
        "name": "PAYMENT_INFO_ID_ASC"
      },
      {
        "name": "PAYMENT_INFO_ID_DESC"
      }
    ]
  },
  "TargetEventOptionCondition": {
    "kind": "input",
    "description": "A condition to be used against `TargetEventOption` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "eventId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `eventId` field."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `value` field."
      }
    ]
  },
  "TargetEventOptionFilter": {
    "kind": "input",
    "description": "A filter to be used against `TargetEventOption` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "eventId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `eventId` field."
      },
      {
        "name": "value",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `value` field."
      },
      {
        "name": "targetingEventByEventId",
        "type": "TargetingEventFilter",
        "required": false,
        "description": "Filter by the object’s `targetingEventByEventId` relation."
      },
      {
        "name": "and",
        "type": "[TargetEventOptionFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[TargetEventOptionFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "TargetEventOptionFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "TargetEventOptionsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `TargetEventOption`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "EVENT_ID_ASC"
      },
      {
        "name": "EVENT_ID_DESC"
      },
      {
        "name": "VALUE_ASC"
      },
      {
        "name": "VALUE_DESC"
      }
    ]
  },
  "TargetingEventCondition": {
    "kind": "input",
    "description": "A condition to be used against `TargetingEvent` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `creativeId` field."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      }
    ]
  },
  "TargetingEventFilter": {
    "kind": "input",
    "description": "A filter to be used against `TargetingEvent` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "creativeId",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `creativeId` field."
      },
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "targetEventOptionsByEventId",
        "type": "TargetingEventToManyTargetEventOptionFilter",
        "required": false,
        "description": "Filter by the object’s `targetEventOptionsByEventId` relation."
      },
      {
        "name": "targetEventOptionsByEventIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `targetEventOptionsByEventId` exist."
      },
      {
        "name": "creativeByCreativeId",
        "type": "CreativeFilter",
        "required": false,
        "description": "Filter by the object’s `creativeByCreativeId` relation."
      },
      {
        "name": "and",
        "type": "[TargetingEventFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[TargetingEventFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "TargetingEventFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "TargetingEventsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `TargetingEvent`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "CREATIVE_ID_ASC"
      },
      {
        "name": "CREATIVE_ID_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      }
    ]
  },
  "TargetingEventToManyTargetEventOptionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `TargetEventOption` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "TargetEventOptionFilter",
        "required": false,
        "description": "Every related `TargetEventOption` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "TargetEventOptionFilter",
        "required": false,
        "description": "Some related `TargetEventOption` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "TargetEventOptionFilter",
        "required": false,
        "description": "No related `TargetEventOption` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecInput": {
    "kind": "input",
    "description": "PipelineRunSpec defines the desired state of PipelineRun",
    "fields": [
      {
        "name": "managedBy",
        "type": "String",
        "required": false,
        "description": "ManagedBy indicates which controller is responsible for reconciling\nthis resource. If unset or set to \"tekton.dev/pipeline\", the default\nTekton controller will manage this resource.\nThis field is immutable."
      },
      {
        "name": "params",
        "type": "[TektonDevV1NamespacedPipelineRunSpecParamsItemsInput]",
        "required": false,
        "description": "Params is a list of parameter names and values."
      },
      {
        "name": "pipelineRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecPipelineRefInput",
        "required": false
      },
      {
        "name": "pipelineSpec",
        "type": "JSON",
        "required": false,
        "description": "Specifying PipelineSpec can be disabled by setting\n`disable-inline-spec` feature flag.\nSee Pipeline.spec (API version: tekton.dev/v1)"
      },
      {
        "name": "status",
        "type": "String",
        "required": false,
        "description": "Used for cancelling a pipelinerun (and maybe more later on)"
      },
      {
        "name": "taskRunSpecs",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsInput]",
        "required": false,
        "description": "TaskRunSpecs holds a set of runtime specs"
      },
      {
        "name": "taskRunTemplate",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplateInput",
        "required": false
      },
      {
        "name": "timeouts",
        "type": "TektonDevV1NamespacedPipelineRunSpecTimeoutsInput",
        "required": false
      },
      {
        "name": "workspaces",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsInput]",
        "required": false,
        "description": "Workspaces holds a set of workspace bindings that must match names\nwith those declared in the pipeline."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecParamsItemsInput": {
    "kind": "input",
    "description": "Param declares an ParamValues to use for the parameter called name.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "value",
        "type": "JSON!",
        "required": true
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecPipelineRefInput": {
    "kind": "input",
    "description": "PipelineRef can be used to refer to a specific instance of a Pipeline.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "API version of the referent"
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent; More info: http://kubernetes.io/docs/user-guide/identifiers#names"
      },
      {
        "name": "params",
        "type": "[TektonDevV1NamespacedPipelineRunSpecPipelineRefParamsItemsInput]",
        "required": false,
        "description": "Params contains the parameters used to identify the\nreferenced Tekton resource. Example entries might include\n\"repo\" or \"path\" but the set of params ultimately depends on\nthe chosen resolver."
      },
      {
        "name": "resolver",
        "type": "String",
        "required": false,
        "description": "Resolver is the name of the resolver that should perform\nresolution of the referenced Tekton resource, such as \"git\"."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecPipelineRefParamsItemsInput": {
    "kind": "input",
    "description": "Param declares an ParamValues to use for the parameter called name.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true
      },
      {
        "name": "value",
        "type": "JSON!",
        "required": true
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsComputeResourcesClaimsItemsInput": {
    "kind": "input",
    "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container."
      },
      {
        "name": "request",
        "type": "String",
        "required": false,
        "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsComputeResourcesInput": {
    "kind": "input",
    "description": "Compute resources to use for this TaskRun",
    "fields": [
      {
        "name": "claims",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsComputeResourcesClaimsItemsInput]",
        "required": false,
        "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers."
      },
      {
        "name": "limits",
        "type": "JSON",
        "required": false,
        "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "name": "requests",
        "type": "JSON",
        "required": false,
        "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsInput": {
    "kind": "input",
    "description": "PipelineTaskRunSpec  can be used to configure specific\nspecs for a concrete Task",
    "fields": [
      {
        "name": "computeResources",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsComputeResourcesInput",
        "required": false
      },
      {
        "name": "metadata",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsMetadataInput",
        "required": false
      },
      {
        "name": "pipelineTaskName",
        "type": "String",
        "required": false
      },
      {
        "name": "podTemplate",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateInput",
        "required": false
      },
      {
        "name": "serviceAccountName",
        "type": "String",
        "required": false
      },
      {
        "name": "sidecarSpecs",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsSidecarSpecsItemsInput]",
        "required": false
      },
      {
        "name": "stepSpecs",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsStepSpecsItemsInput]",
        "required": false
      },
      {
        "name": "timeout",
        "type": "String",
        "required": false,
        "description": "Duration after which the TaskRun times out. Overrides the timeout specified\non the Task's spec if specified. Takes lower precedence to PipelineRun's\n`spec.timeouts.tasks`\nRefer Go's ParseDuration documentation for expected format: https://golang.org/pkg/time/#ParseDuration"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsMetadataInput": {
    "kind": "input",
    "description": "PipelineTaskMetadata contains the labels or annotations for an EmbeddedTask",
    "fields": [
      {
        "name": "annotations",
        "type": "JSON",
        "required": false
      },
      {
        "name": "labels",
        "type": "JSON",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateDnsConfigInput": {
    "kind": "input",
    "description": "Specifies the DNS parameters of a pod.\nParameters specified here will be merged to the generated DNS\nconfiguration based on DNSPolicy.",
    "fields": [
      {
        "name": "nameservers",
        "type": "[String]",
        "required": false,
        "description": "A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed."
      },
      {
        "name": "options",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateDnsConfigOptionsItemsInput]",
        "required": false,
        "description": "A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy."
      },
      {
        "name": "searches",
        "type": "[String]",
        "required": false,
        "description": "A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateDnsConfigOptionsItemsInput": {
    "kind": "input",
    "description": "PodDNSConfigOption defines DNS resolver options of a pod.",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name is this DNS resolver option's name.\nRequired."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Value is this DNS resolver option's value."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsInput": {
    "kind": "input",
    "description": "EnvVar represents an environment variable present in a Container.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name of the environment variable.\nMay consist of any printable ASCII characters except '='."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n\"$$(VAR_NAME)\" will produce the string literal \"$(VAR_NAME)\".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to \"\"."
      },
      {
        "name": "valueFrom",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromConfigMapKeyRefInput": {
    "kind": "input",
    "description": "Selects a key of a ConfigMap.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "The key to select."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Specify whether the ConfigMap or its key must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromFieldRefInput": {
    "kind": "input",
    "description": "Selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`,\nspec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "Version of the schema the FieldPath is written in terms of, defaults to \"v1\"."
      },
      {
        "name": "fieldPath",
        "type": "String!",
        "required": true,
        "description": "Path of the field to select in the specified API version."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromFileKeyRefInput": {
    "kind": "input",
    "description": "FileKeyRef selects a key of the env file.\nRequires the EnvFiles feature gate to be enabled.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters."
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'."
      },
      {
        "name": "volumeName",
        "type": "String!",
        "required": true,
        "description": "The name of the volume mount containing the env file."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromInput": {
    "kind": "input",
    "description": "Source for the environment variable's value. Cannot be used if value is not empty.",
    "fields": [
      {
        "name": "configMapKeyRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromConfigMapKeyRefInput",
        "required": false
      },
      {
        "name": "fieldRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromFieldRefInput",
        "required": false
      },
      {
        "name": "fileKeyRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromFileKeyRefInput",
        "required": false
      },
      {
        "name": "resourceFieldRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromResourceFieldRefInput",
        "required": false
      },
      {
        "name": "secretKeyRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromSecretKeyRefInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromResourceFieldRefInput": {
    "kind": "input",
    "description": "Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.",
    "fields": [
      {
        "name": "containerName",
        "type": "String",
        "required": false,
        "description": "Container name: required for volumes, optional for env vars"
      },
      {
        "name": "divisor",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromResourceFieldRefDivisor",
        "required": false
      },
      {
        "name": "resource",
        "type": "String!",
        "required": true,
        "description": "Required: resource to select"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsValueFromSecretKeyRefInput": {
    "kind": "input",
    "description": "Selects a key of a secret in the pod's namespace",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "The key of the secret to select from.  Must be a valid secret key."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Specify whether the Secret or its key must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateHostAliasesItemsInput": {
    "kind": "input",
    "description": "HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the\npod's hosts file.",
    "fields": [
      {
        "name": "hostnames",
        "type": "[String]",
        "required": false,
        "description": "Hostnames for the above IP address."
      },
      {
        "name": "ip",
        "type": "String!",
        "required": true,
        "description": "IP address of the host file entry."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateImagePullSecretsItemsInput": {
    "kind": "input",
    "description": "LocalObjectReference contains enough information to let you locate the\nreferenced object inside the same namespace.",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateInput": {
    "kind": "input",
    "description": "PodTemplate holds pod specific configuration",
    "fields": [
      {
        "name": "affinity",
        "type": "JSON",
        "required": false,
        "description": "If specified, the pod's scheduling constraints.\nSee Pod.spec.affinity (API version: v1)"
      },
      {
        "name": "automountServiceAccountToken",
        "type": "Boolean",
        "required": false,
        "description": "AutomountServiceAccountToken indicates whether pods running as this\nservice account should have an API token automatically mounted."
      },
      {
        "name": "dnsConfig",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateDnsConfigInput",
        "required": false
      },
      {
        "name": "dnsPolicy",
        "type": "String",
        "required": false,
        "description": "Set DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are\n'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig\nwill be merged with the policy selected with DNSPolicy."
      },
      {
        "name": "enableServiceLinks",
        "type": "Boolean",
        "required": false,
        "description": "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true."
      },
      {
        "name": "env",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateEnvItemsInput]",
        "required": false,
        "description": "List of environment variables that can be provided to the containers belonging to the pod."
      },
      {
        "name": "hostAliases",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateHostAliasesItemsInput]",
        "required": false,
        "description": "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified. This is only valid for non-hostNetwork pods."
      },
      {
        "name": "hostNetwork",
        "type": "Boolean",
        "required": false,
        "description": "HostNetwork specifies whether the pod may use the node network namespace"
      },
      {
        "name": "hostUsers",
        "type": "Boolean",
        "required": false,
        "description": "HostUsers indicates whether the pod will use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new user namespace is created for the pod. Setting false\nis useful to mitigating container breakout vulnerabilities such as allowing\ncontainers to run as root without their user having root privileges on the host.\nThis field depends on the kubernetes feature gate UserNamespacesSupport being enabled."
      },
      {
        "name": "imagePullSecrets",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateImagePullSecretsItemsInput]",
        "required": false,
        "description": "ImagePullSecrets gives the name of the secret used by the pod to pull the image if specified"
      },
      {
        "name": "nodeSelector",
        "type": "JSON",
        "required": false,
        "description": "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/"
      },
      {
        "name": "priorityClassName",
        "type": "String",
        "required": false,
        "description": "If specified, indicates the pod's priority. \"system-node-critical\" and\n\"system-cluster-critical\" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault."
      },
      {
        "name": "runtimeClassName",
        "type": "String",
        "required": false,
        "description": "RuntimeClassName refers to a RuntimeClass object in the node.k8s.io\ngroup, which should be used to run this pod. If no RuntimeClass resource\nmatches the named class, the pod will not be run. If unset or empty, the\n\"legacy\" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/runtime-class.md\nThis is a beta feature as of Kubernetes v1.14."
      },
      {
        "name": "schedulerName",
        "type": "String",
        "required": false,
        "description": "SchedulerName specifies the scheduler to be used to dispatch the Pod"
      },
      {
        "name": "securityContext",
        "type": "JSON",
        "required": false,
        "description": "SecurityContext holds pod-level security attributes and common container settings.\nOptional: Defaults to empty.  See type description for default values of each field.\nSee Pod.spec.securityContext (API version: v1)"
      },
      {
        "name": "tolerations",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTolerationsItemsInput]",
        "required": false,
        "description": "If specified, the pod's tolerations."
      },
      {
        "name": "topologySpreadConstraints",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTopologySpreadConstraintsItemsInput]",
        "required": false,
        "description": "TopologySpreadConstraints controls how Pods are spread across your cluster among\nfailure-domains such as regions, zones, nodes, and other user-defined topology domains."
      },
      {
        "name": "volumes",
        "type": "JSON",
        "required": false,
        "description": "List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\nSee Pod.spec.volumes (API version: v1)"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTolerationsItemsInput": {
    "kind": "input",
    "description": "The pod this Toleration is attached to tolerates any taint that matches\nthe triple <key,value,effect> using the matching operator <operator>.",
    "fields": [
      {
        "name": "effect",
        "type": "String",
        "required": false,
        "description": "Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute."
      },
      {
        "name": "key",
        "type": "String",
        "required": false,
        "description": "Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys."
      },
      {
        "name": "operator",
        "type": "String",
        "required": false,
        "description": "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators)."
      },
      {
        "name": "tolerationSeconds",
        "type": "BigInt",
        "required": false,
        "description": "TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTopologySpreadConstraintsItemsInput": {
    "kind": "input",
    "description": "TopologySpreadConstraint specifies how to spread matching pods among the given topology.",
    "fields": [
      {
        "name": "labelSelector",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTopologySpreadConstraintsItemsLabelSelectorInput",
        "required": false
      },
      {
        "name": "matchLabelKeys",
        "type": "[String]",
        "required": false,
        "description": "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default)."
      },
      {
        "name": "maxSkew",
        "type": "Int!",
        "required": true,
        "description": "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n| zone1 | zone2 | zone3 |\n|  P P  |  P P  |   P   |\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed."
      },
      {
        "name": "minDomains",
        "type": "Int",
        "required": false,
        "description": "MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats \"global minimum\" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won't schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n| zone1 | zone2 | zone3 |\n|  P P  |  P P  |  P P  |\nThe number of domains is less than 5(MinDomains), so \"global minimum\" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew."
      },
      {
        "name": "nodeAffinityPolicy",
        "type": "String",
        "required": false,
        "description": "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector\nwhen calculating pod topology spread skew. Options are:\n- Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations.\n- Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy."
      },
      {
        "name": "nodeTaintsPolicy",
        "type": "String",
        "required": false,
        "description": "NodeTaintsPolicy indicates how we will treat node taints when calculating\npod topology spread skew. Options are:\n- Honor: nodes without taints, along with tainted nodes for which the incoming pod\nhas a toleration, are included.\n- Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy."
      },
      {
        "name": "topologyKey",
        "type": "String!",
        "required": true,
        "description": "TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a \"bucket\", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is \"kubernetes.io/hostname\", each Node is a domain of that topology.\nAnd, if TopologyKey is \"topology.kubernetes.io/zone\", each zone is a domain of that topology.\nIt's a required field."
      },
      {
        "name": "whenUnsatisfiable",
        "type": "String!",
        "required": true,
        "description": "WhenUnsatisfiable indicates how to deal with a pod if it doesn't satisfy\nthe spread constraint.\n- DoNotSchedule (default) tells the scheduler not to schedule it.\n- ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered \"Unsatisfiable\" for an incoming pod\nif and only if every possible node assignment for that pod would violate\n\"MaxSkew\" on some topology.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 3/1/1:\n| zone1 | zone2 | zone3 |\n| P P P |   P   |   P   |\nIf WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled\nto zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies\nMaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler\nwon't make it *more* imbalanced.\nIt's a required field."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTopologySpreadConstraintsItemsLabelSelectorInput": {
    "kind": "input",
    "description": "LabelSelector is used to find matching pods.\nPods that match this label selector are counted to determine the number of pods\nin their corresponding topology domain.",
    "fields": [
      {
        "name": "matchExpressions",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTopologySpreadConstraintsItemsLabelSelectorMatchExpressionsItemsInput]",
        "required": false,
        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed."
      },
      {
        "name": "matchLabels",
        "type": "JSON",
        "required": false,
        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsPodTemplateTopologySpreadConstraintsItemsLabelSelectorMatchExpressionsItemsInput": {
    "kind": "input",
    "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the label key that the selector applies to."
      },
      {
        "name": "operator",
        "type": "String!",
        "required": true,
        "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist."
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsSidecarSpecsItemsComputeResourcesClaimsItemsInput": {
    "kind": "input",
    "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container."
      },
      {
        "name": "request",
        "type": "String",
        "required": false,
        "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsSidecarSpecsItemsComputeResourcesInput": {
    "kind": "input",
    "description": "The resource requirements to apply to the Sidecar.",
    "fields": [
      {
        "name": "claims",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsSidecarSpecsItemsComputeResourcesClaimsItemsInput]",
        "required": false,
        "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers."
      },
      {
        "name": "limits",
        "type": "JSON",
        "required": false,
        "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "name": "requests",
        "type": "JSON",
        "required": false,
        "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsSidecarSpecsItemsInput": {
    "kind": "input",
    "description": "TaskRunSidecarSpec is used to override the values of a Sidecar in the corresponding Task.",
    "fields": [
      {
        "name": "computeResources",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsSidecarSpecsItemsComputeResourcesInput!",
        "required": true
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "The name of the Sidecar to override."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsStepSpecsItemsComputeResourcesClaimsItemsInput": {
    "kind": "input",
    "description": "ResourceClaim references one entry in PodSpec.ResourceClaims.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container."
      },
      {
        "name": "request",
        "type": "String",
        "required": false,
        "description": "Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsStepSpecsItemsComputeResourcesInput": {
    "kind": "input",
    "description": "The resource requirements to apply to the Step.",
    "fields": [
      {
        "name": "claims",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsStepSpecsItemsComputeResourcesClaimsItemsInput]",
        "required": false,
        "description": "Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers."
      },
      {
        "name": "limits",
        "type": "JSON",
        "required": false,
        "description": "Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "name": "requests",
        "type": "JSON",
        "required": false,
        "description": "Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsStepSpecsItemsInput": {
    "kind": "input",
    "description": "TaskRunStepSpec is used to override the values of a Step in the corresponding Task.",
    "fields": [
      {
        "name": "computeResources",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunSpecsItemsStepSpecsItemsComputeResourcesInput!",
        "required": true
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "The name of the Step to override."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplateInput": {
    "kind": "input",
    "description": "TaskRunTemplate represent template of taskrun",
    "fields": [
      {
        "name": "podTemplate",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateInput",
        "required": false
      },
      {
        "name": "serviceAccountName",
        "type": "String",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateDnsConfigInput": {
    "kind": "input",
    "description": "Specifies the DNS parameters of a pod.\nParameters specified here will be merged to the generated DNS\nconfiguration based on DNSPolicy.",
    "fields": [
      {
        "name": "nameservers",
        "type": "[String]",
        "required": false,
        "description": "A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed."
      },
      {
        "name": "options",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateDnsConfigOptionsItemsInput]",
        "required": false,
        "description": "A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy."
      },
      {
        "name": "searches",
        "type": "[String]",
        "required": false,
        "description": "A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateDnsConfigOptionsItemsInput": {
    "kind": "input",
    "description": "PodDNSConfigOption defines DNS resolver options of a pod.",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name is this DNS resolver option's name.\nRequired."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Value is this DNS resolver option's value."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsInput": {
    "kind": "input",
    "description": "EnvVar represents an environment variable present in a Container.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name of the environment variable.\nMay consist of any printable ASCII characters except '='."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n\"$$(VAR_NAME)\" will produce the string literal \"$(VAR_NAME)\".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to \"\"."
      },
      {
        "name": "valueFrom",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromConfigMapKeyRefInput": {
    "kind": "input",
    "description": "Selects a key of a ConfigMap.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "The key to select."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Specify whether the ConfigMap or its key must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromFieldRefInput": {
    "kind": "input",
    "description": "Selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`,\nspec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "Version of the schema the FieldPath is written in terms of, defaults to \"v1\"."
      },
      {
        "name": "fieldPath",
        "type": "String!",
        "required": true,
        "description": "Path of the field to select in the specified API version."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromFileKeyRefInput": {
    "kind": "input",
    "description": "FileKeyRef selects a key of the env file.\nRequires the EnvFiles feature gate to be enabled.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters."
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'."
      },
      {
        "name": "volumeName",
        "type": "String!",
        "required": true,
        "description": "The name of the volume mount containing the env file."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromInput": {
    "kind": "input",
    "description": "Source for the environment variable's value. Cannot be used if value is not empty.",
    "fields": [
      {
        "name": "configMapKeyRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromConfigMapKeyRefInput",
        "required": false
      },
      {
        "name": "fieldRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromFieldRefInput",
        "required": false
      },
      {
        "name": "fileKeyRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromFileKeyRefInput",
        "required": false
      },
      {
        "name": "resourceFieldRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromResourceFieldRefInput",
        "required": false
      },
      {
        "name": "secretKeyRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromSecretKeyRefInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromResourceFieldRefInput": {
    "kind": "input",
    "description": "Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.",
    "fields": [
      {
        "name": "containerName",
        "type": "String",
        "required": false,
        "description": "Container name: required for volumes, optional for env vars"
      },
      {
        "name": "divisor",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromResourceFieldRefDivisor",
        "required": false
      },
      {
        "name": "resource",
        "type": "String!",
        "required": true,
        "description": "Required: resource to select"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsValueFromSecretKeyRefInput": {
    "kind": "input",
    "description": "Selects a key of a secret in the pod's namespace",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "The key of the secret to select from.  Must be a valid secret key."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "Specify whether the Secret or its key must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateHostAliasesItemsInput": {
    "kind": "input",
    "description": "HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the\npod's hosts file.",
    "fields": [
      {
        "name": "hostnames",
        "type": "[String]",
        "required": false,
        "description": "Hostnames for the above IP address."
      },
      {
        "name": "ip",
        "type": "String!",
        "required": true,
        "description": "IP address of the host file entry."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateImagePullSecretsItemsInput": {
    "kind": "input",
    "description": "LocalObjectReference contains enough information to let you locate the\nreferenced object inside the same namespace.",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateInput": {
    "kind": "input",
    "description": "PodTemplate holds pod specific configuration",
    "fields": [
      {
        "name": "affinity",
        "type": "JSON",
        "required": false,
        "description": "If specified, the pod's scheduling constraints.\nSee Pod.spec.affinity (API version: v1)"
      },
      {
        "name": "automountServiceAccountToken",
        "type": "Boolean",
        "required": false,
        "description": "AutomountServiceAccountToken indicates whether pods running as this\nservice account should have an API token automatically mounted."
      },
      {
        "name": "dnsConfig",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateDnsConfigInput",
        "required": false
      },
      {
        "name": "dnsPolicy",
        "type": "String",
        "required": false,
        "description": "Set DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are\n'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig\nwill be merged with the policy selected with DNSPolicy."
      },
      {
        "name": "enableServiceLinks",
        "type": "Boolean",
        "required": false,
        "description": "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true."
      },
      {
        "name": "env",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateEnvItemsInput]",
        "required": false,
        "description": "List of environment variables that can be provided to the containers belonging to the pod."
      },
      {
        "name": "hostAliases",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateHostAliasesItemsInput]",
        "required": false,
        "description": "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified. This is only valid for non-hostNetwork pods."
      },
      {
        "name": "hostNetwork",
        "type": "Boolean",
        "required": false,
        "description": "HostNetwork specifies whether the pod may use the node network namespace"
      },
      {
        "name": "hostUsers",
        "type": "Boolean",
        "required": false,
        "description": "HostUsers indicates whether the pod will use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new user namespace is created for the pod. Setting false\nis useful to mitigating container breakout vulnerabilities such as allowing\ncontainers to run as root without their user having root privileges on the host.\nThis field depends on the kubernetes feature gate UserNamespacesSupport being enabled."
      },
      {
        "name": "imagePullSecrets",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateImagePullSecretsItemsInput]",
        "required": false,
        "description": "ImagePullSecrets gives the name of the secret used by the pod to pull the image if specified"
      },
      {
        "name": "nodeSelector",
        "type": "JSON",
        "required": false,
        "description": "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/"
      },
      {
        "name": "priorityClassName",
        "type": "String",
        "required": false,
        "description": "If specified, indicates the pod's priority. \"system-node-critical\" and\n\"system-cluster-critical\" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault."
      },
      {
        "name": "runtimeClassName",
        "type": "String",
        "required": false,
        "description": "RuntimeClassName refers to a RuntimeClass object in the node.k8s.io\ngroup, which should be used to run this pod. If no RuntimeClass resource\nmatches the named class, the pod will not be run. If unset or empty, the\n\"legacy\" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/runtime-class.md\nThis is a beta feature as of Kubernetes v1.14."
      },
      {
        "name": "schedulerName",
        "type": "String",
        "required": false,
        "description": "SchedulerName specifies the scheduler to be used to dispatch the Pod"
      },
      {
        "name": "securityContext",
        "type": "JSON",
        "required": false,
        "description": "SecurityContext holds pod-level security attributes and common container settings.\nOptional: Defaults to empty.  See type description for default values of each field.\nSee Pod.spec.securityContext (API version: v1)"
      },
      {
        "name": "tolerations",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTolerationsItemsInput]",
        "required": false,
        "description": "If specified, the pod's tolerations."
      },
      {
        "name": "topologySpreadConstraints",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTopologySpreadConstraintsItemsInput]",
        "required": false,
        "description": "TopologySpreadConstraints controls how Pods are spread across your cluster among\nfailure-domains such as regions, zones, nodes, and other user-defined topology domains."
      },
      {
        "name": "volumes",
        "type": "JSON",
        "required": false,
        "description": "List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\nSee Pod.spec.volumes (API version: v1)"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTolerationsItemsInput": {
    "kind": "input",
    "description": "The pod this Toleration is attached to tolerates any taint that matches\nthe triple <key,value,effect> using the matching operator <operator>.",
    "fields": [
      {
        "name": "effect",
        "type": "String",
        "required": false,
        "description": "Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute."
      },
      {
        "name": "key",
        "type": "String",
        "required": false,
        "description": "Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys."
      },
      {
        "name": "operator",
        "type": "String",
        "required": false,
        "description": "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators)."
      },
      {
        "name": "tolerationSeconds",
        "type": "BigInt",
        "required": false,
        "description": "TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTopologySpreadConstraintsItemsInput": {
    "kind": "input",
    "description": "TopologySpreadConstraint specifies how to spread matching pods among the given topology.",
    "fields": [
      {
        "name": "labelSelector",
        "type": "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTopologySpreadConstraintsItemsLabelSelectorInput",
        "required": false
      },
      {
        "name": "matchLabelKeys",
        "type": "[String]",
        "required": false,
        "description": "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default)."
      },
      {
        "name": "maxSkew",
        "type": "Int!",
        "required": true,
        "description": "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n| zone1 | zone2 | zone3 |\n|  P P  |  P P  |   P   |\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed."
      },
      {
        "name": "minDomains",
        "type": "Int",
        "required": false,
        "description": "MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats \"global minimum\" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won't schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n| zone1 | zone2 | zone3 |\n|  P P  |  P P  |  P P  |\nThe number of domains is less than 5(MinDomains), so \"global minimum\" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew."
      },
      {
        "name": "nodeAffinityPolicy",
        "type": "String",
        "required": false,
        "description": "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector\nwhen calculating pod topology spread skew. Options are:\n- Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations.\n- Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy."
      },
      {
        "name": "nodeTaintsPolicy",
        "type": "String",
        "required": false,
        "description": "NodeTaintsPolicy indicates how we will treat node taints when calculating\npod topology spread skew. Options are:\n- Honor: nodes without taints, along with tainted nodes for which the incoming pod\nhas a toleration, are included.\n- Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy."
      },
      {
        "name": "topologyKey",
        "type": "String!",
        "required": true,
        "description": "TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a \"bucket\", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is \"kubernetes.io/hostname\", each Node is a domain of that topology.\nAnd, if TopologyKey is \"topology.kubernetes.io/zone\", each zone is a domain of that topology.\nIt's a required field."
      },
      {
        "name": "whenUnsatisfiable",
        "type": "String!",
        "required": true,
        "description": "WhenUnsatisfiable indicates how to deal with a pod if it doesn't satisfy\nthe spread constraint.\n- DoNotSchedule (default) tells the scheduler not to schedule it.\n- ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered \"Unsatisfiable\" for an incoming pod\nif and only if every possible node assignment for that pod would violate\n\"MaxSkew\" on some topology.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 3/1/1:\n| zone1 | zone2 | zone3 |\n| P P P |   P   |   P   |\nIf WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled\nto zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies\nMaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler\nwon't make it *more* imbalanced.\nIt's a required field."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTopologySpreadConstraintsItemsLabelSelectorInput": {
    "kind": "input",
    "description": "LabelSelector is used to find matching pods.\nPods that match this label selector are counted to determine the number of pods\nin their corresponding topology domain.",
    "fields": [
      {
        "name": "matchExpressions",
        "type": "[TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTopologySpreadConstraintsItemsLabelSelectorMatchExpressionsItemsInput]",
        "required": false,
        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed."
      },
      {
        "name": "matchLabels",
        "type": "JSON",
        "required": false,
        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTaskRunTemplatePodTemplateTopologySpreadConstraintsItemsLabelSelectorMatchExpressionsItemsInput": {
    "kind": "input",
    "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the label key that the selector applies to."
      },
      {
        "name": "operator",
        "type": "String!",
        "required": true,
        "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist."
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecTimeoutsInput": {
    "kind": "input",
    "description": "Time after which the Pipeline times out.\nCurrently three keys are accepted in the map\npipeline, tasks and finally\nwith Timeouts.pipeline >= Timeouts.tasks + Timeouts.finally",
    "fields": [
      {
        "name": "finally",
        "type": "String",
        "required": false,
        "description": "Finally sets the maximum allowed duration of this pipeline's finally"
      },
      {
        "name": "pipeline",
        "type": "String",
        "required": false,
        "description": "Pipeline sets the maximum allowed duration for execution of the entire pipeline. The sum of individual timeouts for tasks and finally must not exceed this value."
      },
      {
        "name": "tasks",
        "type": "String",
        "required": false,
        "description": "Tasks sets the maximum allowed duration of this pipeline's tasks"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsConfigMapInput": {
    "kind": "input",
    "description": "ConfigMap represents a configMap that should populate this workspace.",
    "fields": [
      {
        "name": "defaultMode",
        "type": "Int",
        "required": false,
        "description": "defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "items",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsConfigMapItemsItemsInput]",
        "required": false,
        "description": "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "optional specify whether the ConfigMap or its keys must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsConfigMapItemsItemsInput": {
    "kind": "input",
    "description": "Maps a string key to a path within a volume.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the key to project."
      },
      {
        "name": "mode",
        "type": "Int",
        "required": false,
        "description": "mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsCsiInput": {
    "kind": "input",
    "description": "CSI (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.",
    "fields": [
      {
        "name": "driver",
        "type": "String!",
        "required": true,
        "description": "driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster."
      },
      {
        "name": "fsType",
        "type": "String",
        "required": false,
        "description": "fsType to mount. Ex. \"ext4\", \"xfs\", \"ntfs\".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply."
      },
      {
        "name": "nodePublishSecretRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsCsiNodePublishSecretRefInput",
        "required": false
      },
      {
        "name": "readOnly",
        "type": "Boolean",
        "required": false,
        "description": "readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write)."
      },
      {
        "name": "volumeAttributes",
        "type": "JSON",
        "required": false,
        "description": "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsCsiNodePublishSecretRefInput": {
    "kind": "input",
    "description": "nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and  may be empty if no secret is required. If the\nsecret object contains more than one secret, all secret references are passed.",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsEmptyDirInput": {
    "kind": "input",
    "description": "EmptyDir represents a temporary directory that shares a Task's lifetime.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\nEither this OR PersistentVolumeClaim can be used.",
    "fields": [
      {
        "name": "medium",
        "type": "String",
        "required": false,
        "description": "medium represents what type of storage medium should back this directory.\nThe default is \"\" which means to use the node's default medium.\nMust be an empty string (default) or Memory.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir"
      },
      {
        "name": "sizeLimit",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsEmptyDirSizeLimit",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsEmptyDirSizeLimit": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsInput": {
    "kind": "input",
    "description": "WorkspaceBinding maps a Task's declared workspace to a Volume.",
    "fields": [
      {
        "name": "configMap",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsConfigMapInput",
        "required": false
      },
      {
        "name": "csi",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsCsiInput",
        "required": false
      },
      {
        "name": "emptyDir",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsEmptyDirInput",
        "required": false
      },
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name is the name of the workspace populated by the volume."
      },
      {
        "name": "persistentVolumeClaim",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsPersistentVolumeClaimInput",
        "required": false
      },
      {
        "name": "projected",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedInput",
        "required": false
      },
      {
        "name": "secret",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsSecretInput",
        "required": false
      },
      {
        "name": "subPath",
        "type": "String",
        "required": false,
        "description": "SubPath is optionally a directory on the volume which should be used\nfor this binding (i.e. the volume will be mounted at this sub directory)."
      },
      {
        "name": "volumeClaimTemplate",
        "type": "JSON",
        "required": false,
        "description": "VolumeClaimTemplate is a template for a claim that will be created in the same namespace.\nThe PipelineRun controller is responsible for creating a unique claim for each instance of PipelineRun.\nSee PersistentVolumeClaim (API version: v1)"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsPersistentVolumeClaimInput": {
    "kind": "input",
    "description": "PersistentVolumeClaimVolumeSource represents a reference to a\nPersistentVolumeClaim in the same namespace. Either this OR EmptyDir can be used.",
    "fields": [
      {
        "name": "claimName",
        "type": "String!",
        "required": true,
        "description": "claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims"
      },
      {
        "name": "readOnly",
        "type": "Boolean",
        "required": false,
        "description": "readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedInput": {
    "kind": "input",
    "description": "Projected represents a projected volume that should populate this workspace.",
    "fields": [
      {
        "name": "defaultMode",
        "type": "Int",
        "required": false,
        "description": "defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "sources",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsInput]",
        "required": false,
        "description": "sources is the list of volume projections. Each entry in this list\nhandles one source."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsClusterTrustBundleInput": {
    "kind": "input",
    "description": "ClusterTrustBundle allows a pod to access the `.spec.trustBundle` field\nof ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the\ncombination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written\ninto the pod filesystem.  Esoteric PEM features such as inter-block\ncomments and block headers are stripped.  Certificates are deduplicated.\nThe ordering of certificates within the file is arbitrary, and Kubelet\nmay change the order over time.",
    "fields": [
      {
        "name": "labelSelector",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsClusterTrustBundleLabelSelectorInput",
        "required": false
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector."
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "Relative path from the volume root to write the bundle."
      },
      {
        "name": "signerName",
        "type": "String",
        "required": false,
        "description": "Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsClusterTrustBundleLabelSelectorInput": {
    "kind": "input",
    "description": "Select all ClusterTrustBundles that match this label selector.  Only has\neffect if signerName is set.  Mutually-exclusive with name.  If unset,\ninterpreted as \"match nothing\".  If set but empty, interpreted as \"match\neverything\".",
    "fields": [
      {
        "name": "matchExpressions",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsClusterTrustBundleLabelSelectorMatchExpressionsItemsInput]",
        "required": false,
        "description": "matchExpressions is a list of label selector requirements. The requirements are ANDed."
      },
      {
        "name": "matchLabels",
        "type": "JSON",
        "required": false,
        "description": "matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is \"key\", the\noperator is \"In\", and the values array contains only \"value\". The requirements are ANDed."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsClusterTrustBundleLabelSelectorMatchExpressionsItemsInput": {
    "kind": "input",
    "description": "A label selector requirement is a selector that contains values, a key, and an operator that\nrelates the key and values.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the label key that the selector applies to."
      },
      {
        "name": "operator",
        "type": "String!",
        "required": true,
        "description": "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist."
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsConfigMapInput": {
    "kind": "input",
    "description": "configMap information about the configMap data to project",
    "fields": [
      {
        "name": "items",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsConfigMapItemsItemsInput]",
        "required": false,
        "description": "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "optional specify whether the ConfigMap or its keys must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsConfigMapItemsItemsInput": {
    "kind": "input",
    "description": "Maps a string key to a path within a volume.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the key to project."
      },
      {
        "name": "mode",
        "type": "Int",
        "required": false,
        "description": "mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiInput": {
    "kind": "input",
    "description": "downwardAPI information about the downwardAPI data to project",
    "fields": [
      {
        "name": "items",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsInput]",
        "required": false,
        "description": "Items is a list of DownwardAPIVolume file"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsFieldRefInput": {
    "kind": "input",
    "description": "Required: Selects a field of the pod: only annotations, labels, name, namespace and uid are supported.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "Version of the schema the FieldPath is written in terms of, defaults to \"v1\"."
      },
      {
        "name": "fieldPath",
        "type": "String!",
        "required": true,
        "description": "Path of the field to select in the specified API version."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsInput": {
    "kind": "input",
    "description": "DownwardAPIVolumeFile represents information to create the file containing the pod field",
    "fields": [
      {
        "name": "fieldRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsFieldRefInput",
        "required": false
      },
      {
        "name": "mode",
        "type": "Int",
        "required": false,
        "description": "Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'"
      },
      {
        "name": "resourceFieldRef",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsResourceFieldRefInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsResourceFieldRefInput": {
    "kind": "input",
    "description": "Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.",
    "fields": [
      {
        "name": "containerName",
        "type": "String",
        "required": false,
        "description": "Container name: required for volumes, optional for env vars"
      },
      {
        "name": "divisor",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsResourceFieldRefDivisor",
        "required": false
      },
      {
        "name": "resource",
        "type": "String!",
        "required": true,
        "description": "Required: resource to select"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsInput": {
    "kind": "input",
    "description": "Projection that may be projected along with other supported volume types.\nExactly one of these fields must be set.",
    "fields": [
      {
        "name": "clusterTrustBundle",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsClusterTrustBundleInput",
        "required": false
      },
      {
        "name": "configMap",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsConfigMapInput",
        "required": false
      },
      {
        "name": "downwardApi",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiInput",
        "required": false
      },
      {
        "name": "podCertificate",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsPodCertificateInput",
        "required": false
      },
      {
        "name": "secret",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsSecretInput",
        "required": false
      },
      {
        "name": "serviceAccountToken",
        "type": "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsServiceAccountTokenInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsPodCertificateInput": {
    "kind": "input",
    "description": "Projects an auto-rotating credential bundle (private key and certificate\nchain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a\nPodCertificateRequest to the named signer.  Once the signer approves the\nrequest and issues a certificate chain, Kubelet writes the key and\ncertificate chain to the pod filesystem.  The pod does not start until\ncertificates have been issued for each podCertificate projected volume\nsource in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated\nby the signer using the PodCertificateRequest.Status.BeginRefreshAt\ntimestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath\nfield, or separate files, indicated by the keyPath and\ncertificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM\nentry is the private key (in PKCS#8 format), and the remaining PEM\nentries are the certificate chain issued by the signer (typically,\nsigners will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code\ncan read it atomically.  If you use keyPath and certificateChainPath,\nyour application must make two separate file reads. If these coincide\nwith a certificate rotation, it is possible that the private key and leaf\ncertificate you read may not correspond to each other.  Your application\nwill need to check for this condition, and re-read until they are\nconsistent.\n\nThe named signer controls chooses the format of the certificate it\nissues; consult the signer implementation's documentation to learn how to\nuse the certificates it issues.",
    "fields": [
      {
        "name": "certificateChainPath",
        "type": "String",
        "required": false,
        "description": "Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation."
      },
      {
        "name": "credentialBundlePath",
        "type": "String",
        "required": false,
        "description": "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key."
      },
      {
        "name": "keyPath",
        "type": "String",
        "required": false,
        "description": "Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation."
      },
      {
        "name": "keyType",
        "type": "String!",
        "required": true,
        "description": "The type of keypair Kubelet will generate for the pod.\n\nValid values are \"RSA3072\", \"RSA4096\", \"ECDSAP256\", \"ECDSAP384\",\n\"ECDSAP521\", and \"ED25519\"."
      },
      {
        "name": "maxExpirationSeconds",
        "type": "Int",
        "required": false,
        "description": "maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours."
      },
      {
        "name": "signerName",
        "type": "String!",
        "required": true,
        "description": "Kubelet's generated CSRs will be addressed to this signer."
      },
      {
        "name": "userAnnotations",
        "type": "JSON",
        "required": false,
        "description": "userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsSecretInput": {
    "kind": "input",
    "description": "secret information about the secret data to project",
    "fields": [
      {
        "name": "items",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsSecretItemsItemsInput]",
        "required": false,
        "description": "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'."
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names"
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "optional field specify whether the Secret or its key must be defined"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsSecretItemsItemsInput": {
    "kind": "input",
    "description": "Maps a string key to a path within a volume.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the key to project."
      },
      {
        "name": "mode",
        "type": "Int",
        "required": false,
        "description": "mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsProjectedSourcesItemsServiceAccountTokenInput": {
    "kind": "input",
    "description": "serviceAccountToken is information about the serviceAccountToken data to project",
    "fields": [
      {
        "name": "audience",
        "type": "String",
        "required": false,
        "description": "audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver."
      },
      {
        "name": "expirationSeconds",
        "type": "BigInt",
        "required": false,
        "description": "expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "path is the path relative to the mount point of the file to project the\ntoken into."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsSecretInput": {
    "kind": "input",
    "description": "Secret represents a secret that should populate this workspace.",
    "fields": [
      {
        "name": "defaultMode",
        "type": "Int",
        "required": false,
        "description": "defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "items",
        "type": "[TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsSecretItemsItemsInput]",
        "required": false,
        "description": "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'."
      },
      {
        "name": "optional",
        "type": "Boolean",
        "required": false,
        "description": "optional field specify whether the Secret or its keys must be defined"
      },
      {
        "name": "secretName",
        "type": "String",
        "required": false,
        "description": "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunSpecWorkspacesItemsSecretItemsItemsInput": {
    "kind": "input",
    "description": "Maps a string key to a path within a volume.",
    "fields": [
      {
        "name": "key",
        "type": "String!",
        "required": true,
        "description": "key is the key to project."
      },
      {
        "name": "mode",
        "type": "Int",
        "required": false,
        "description": "mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set."
      },
      {
        "name": "path",
        "type": "String!",
        "required": true,
        "description": "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusChildReferencesItemsInput": {
    "kind": "input",
    "description": "ChildStatusReference is used to point to the statuses of individual TaskRuns and Runs within this PipelineRun.",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false
      },
      {
        "name": "displayName",
        "type": "String",
        "required": false,
        "description": "DisplayName is a user-facing name of the pipelineTask that may be\nused to populate a UI."
      },
      {
        "name": "kind",
        "type": "String",
        "required": false
      },
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Name is the name of the TaskRun or Run this is referencing."
      },
      {
        "name": "pipelineTaskName",
        "type": "String",
        "required": false,
        "description": "PipelineTaskName is the name of the PipelineTask this is referencing."
      },
      {
        "name": "whenExpressions",
        "type": "[TektonDevV1NamespacedPipelineRunStatusChildReferencesItemsWhenExpressionsItemsInput]",
        "required": false,
        "description": "WhenExpressions is the list of checks guarding the execution of the PipelineTask"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusChildReferencesItemsWhenExpressionsItemsInput": {
    "kind": "input",
    "description": "WhenExpression allows a PipelineTask to declare expressions to be evaluated before the Task is run\nto determine whether the Task should be executed or skipped",
    "fields": [
      {
        "name": "cel",
        "type": "String",
        "required": false,
        "description": "CEL is a string of Common Language Expression, which can be used to conditionally execute\nthe task based on the result of the expression evaluation\nMore info about CEL syntax: https://github.com/google/cel-spec/blob/master/doc/langdef.md"
      },
      {
        "name": "input",
        "type": "String",
        "required": false,
        "description": "Input is the string for guard checking which can be a static input or an output from a parent Task"
      },
      {
        "name": "operator",
        "type": "String",
        "required": false,
        "description": "Operator that represents an Input's relationship to the values"
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "Values is an array of strings, which is compared against the input, for guard checking\nIt must be non-empty"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusConditionsItemsInput": {
    "kind": "input",
    "description": "Condition defines a readiness condition for a Knative resource.\nSee: https://github.com/kubernetes/community/blob/master/contributors/devel/sig-architecture/api-conventions.md#typical-status-properties",
    "fields": [
      {
        "name": "lastTransitionTime",
        "type": "String",
        "required": false,
        "description": "LastTransitionTime is the last time the condition transitioned from one status to another.\nWe use VolatileTime in place of metav1.Time to exclude this from creating equality.Semantic\ndifferences (all other things held constant)."
      },
      {
        "name": "message",
        "type": "String",
        "required": false,
        "description": "A human readable message indicating details about the transition."
      },
      {
        "name": "reason",
        "type": "String",
        "required": false,
        "description": "The reason for the condition's last transition."
      },
      {
        "name": "severity",
        "type": "String",
        "required": false,
        "description": "Severity with which to treat failures of this type of condition.\nWhen this is not specified, it defaults to Error."
      },
      {
        "name": "status",
        "type": "String!",
        "required": true,
        "description": "Status of the condition, one of True, False, Unknown."
      },
      {
        "name": "type",
        "type": "String!",
        "required": true,
        "description": "Type of condition."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusInput": {
    "kind": "input",
    "description": "PipelineRunStatus defines the observed state of PipelineRun",
    "fields": [
      {
        "name": "annotations",
        "type": "JSON",
        "required": false,
        "description": "Annotations is additional Status fields for the Resource to save some\nadditional State as well as convey more information to the user. This is\nroughly akin to Annotations on any k8s resource, just the reconciler conveying\nricher information outwards."
      },
      {
        "name": "childReferences",
        "type": "[TektonDevV1NamespacedPipelineRunStatusChildReferencesItemsInput]",
        "required": false,
        "description": "list of TaskRun and Run names, PipelineTask names, and API versions/kinds for children of this PipelineRun."
      },
      {
        "name": "completionTime",
        "type": "DateTime",
        "required": false,
        "description": "CompletionTime is the time the PipelineRun completed."
      },
      {
        "name": "conditions",
        "type": "[TektonDevV1NamespacedPipelineRunStatusConditionsItemsInput]",
        "required": false,
        "description": "Conditions the latest available observations of a resource's current state."
      },
      {
        "name": "finallyStartTime",
        "type": "DateTime",
        "required": false,
        "description": "FinallyStartTime is when all non-finally tasks have been completed and only finally tasks are being executed."
      },
      {
        "name": "observedGeneration",
        "type": "BigInt",
        "required": false,
        "description": "ObservedGeneration is the 'Generation' of the Service that\nwas last processed by the controller."
      },
      {
        "name": "pipelineSpec",
        "type": "JSON",
        "required": false,
        "description": "PipelineSpec contains the exact spec used to instantiate the run.\nSee Pipeline.spec (API version: tekton.dev/v1)"
      },
      {
        "name": "provenance",
        "type": "TektonDevV1NamespacedPipelineRunStatusProvenanceInput",
        "required": false
      },
      {
        "name": "results",
        "type": "[TektonDevV1NamespacedPipelineRunStatusResultsItemsInput]",
        "required": false,
        "description": "Results are the list of results written out by the pipeline task's containers"
      },
      {
        "name": "skippedTasks",
        "type": "[TektonDevV1NamespacedPipelineRunStatusSkippedTasksItemsInput]",
        "required": false,
        "description": "list of tasks that were skipped due to when expressions evaluating to false"
      },
      {
        "name": "spanContext",
        "type": "JSON",
        "required": false,
        "description": "SpanContext contains tracing span context fields"
      },
      {
        "name": "startTime",
        "type": "DateTime",
        "required": false,
        "description": "StartTime is the time the PipelineRun is actually started."
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusProvenanceFeatureFlagsInput": {
    "kind": "input",
    "description": "FeatureFlags identifies the feature flags that were used during the task/pipeline run",
    "fields": [
      {
        "name": "awaitSidecarReadiness",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "coschedule",
        "type": "String",
        "required": false
      },
      {
        "name": "disableCredsInit",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "disableInlineSpec",
        "type": "String",
        "required": false
      },
      {
        "name": "enableApiFields",
        "type": "String",
        "required": false
      },
      {
        "name": "enableArtifacts",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableCelInWhenExpression",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableConciseResolverSyntax",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableKeepPodOnCancel",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableKubernetesSidecar",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableParamEnum",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableProvenanceInStatus",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableStepActions",
        "type": "Boolean",
        "required": false,
        "description": "EnableStepActions is a no-op flag since StepActions are stable"
      },
      {
        "name": "enableTektonOciBundles",
        "type": "Boolean",
        "required": false,
        "description": "DeprecatedEnableTektonOCIBundles is maintained for backward compatibility\nto allow deletion of PipelineRuns created before v0.62.x.\nThis field is not used and can be removed in a future release\nonce we're confident old PipelineRuns have been cleaned up.\nSee issue #8359 for context."
      },
      {
        "name": "enableTerminationMessageCompression",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enableWaitExponentialBackoff",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "enforceNonfalsifiability",
        "type": "String",
        "required": false
      },
      {
        "name": "maxResultSize",
        "type": "Int",
        "required": false
      },
      {
        "name": "requireGitSshSecretKnownHosts",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "resultExtractionMethod",
        "type": "String",
        "required": false
      },
      {
        "name": "runningInEnvWithInjectedSidecars",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "sendCloudEventsForRuns",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "setSecurityContext",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "setSecurityContextReadOnlyRootFilesystem",
        "type": "Boolean",
        "required": false
      },
      {
        "name": "verificationNoMatchPolicy",
        "type": "String",
        "required": false,
        "description": "VerificationNoMatchPolicy is the feature flag for \"trusted-resources-verification-no-match-policy\"\nVerificationNoMatchPolicy can be set to \"ignore\", \"warn\" and \"fail\" values.\nignore: skip trusted resources verification when no matching verification policies found\nwarn: skip trusted resources verification when no matching verification policies found and log a warning\nfail: fail the taskrun or pipelines run if no matching verification policies found"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusProvenanceInput": {
    "kind": "input",
    "description": "Provenance contains some key authenticated metadata about how a software artifact was built (what sources, what inputs/outputs, etc.).",
    "fields": [
      {
        "name": "featureFlags",
        "type": "TektonDevV1NamespacedPipelineRunStatusProvenanceFeatureFlagsInput",
        "required": false
      },
      {
        "name": "refSource",
        "type": "TektonDevV1NamespacedPipelineRunStatusProvenanceRefSourceInput",
        "required": false
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusProvenanceRefSourceInput": {
    "kind": "input",
    "description": "RefSource identifies the source where a remote task/pipeline came from.",
    "fields": [
      {
        "name": "digest",
        "type": "JSON",
        "required": false,
        "description": "Digest is a collection of cryptographic digests for the contents of the artifact specified by URI.\nExample: {\"sha1\": \"f99d13e554ffcb696dee719fa85b695cb5b0f428\"}"
      },
      {
        "name": "entryPoint",
        "type": "String",
        "required": false,
        "description": "EntryPoint identifies the entry point into the build. This is often a path to a\nbuild definition file and/or a target label within that file.\nExample: \"task/git-clone/0.10/git-clone.yaml\""
      },
      {
        "name": "uri",
        "type": "String",
        "required": false,
        "description": "URI indicates the identity of the source of the build definition.\nExample: \"https://github.com/tektoncd/catalog\""
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusResultsItemsInput": {
    "kind": "input",
    "description": "PipelineRunResult used to describe the results of a pipeline",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name is the result's name as declared by the Pipeline"
      },
      {
        "name": "value",
        "type": "JSON!",
        "required": true,
        "description": "Value is the result returned from the execution of this PipelineRun"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusSkippedTasksItemsInput": {
    "kind": "input",
    "description": "SkippedTask is used to describe the Tasks that were skipped due to their When Expressions\nevaluating to False. This is a struct because we are looking into including more details\nabout the When Expressions that caused this Task to be skipped.",
    "fields": [
      {
        "name": "name",
        "type": "String!",
        "required": true,
        "description": "Name is the Pipeline Task name"
      },
      {
        "name": "reason",
        "type": "String!",
        "required": true,
        "description": "Reason is the cause of the PipelineTask being skipped."
      },
      {
        "name": "whenExpressions",
        "type": "[TektonDevV1NamespacedPipelineRunStatusSkippedTasksItemsWhenExpressionsItemsInput]",
        "required": false,
        "description": "WhenExpressions is the list of checks guarding the execution of the PipelineTask"
      }
    ]
  },
  "TektonDevV1NamespacedPipelineRunStatusSkippedTasksItemsWhenExpressionsItemsInput": {
    "kind": "input",
    "description": "WhenExpression allows a PipelineTask to declare expressions to be evaluated before the Task is run\nto determine whether the Task should be executed or skipped",
    "fields": [
      {
        "name": "cel",
        "type": "String",
        "required": false,
        "description": "CEL is a string of Common Language Expression, which can be used to conditionally execute\nthe task based on the result of the expression evaluation\nMore info about CEL syntax: https://github.com/google/cel-spec/blob/master/doc/langdef.md"
      },
      {
        "name": "input",
        "type": "String",
        "required": false,
        "description": "Input is the string for guard checking which can be a static input or an output from a parent Task"
      },
      {
        "name": "operator",
        "type": "String",
        "required": false,
        "description": "Operator that represents an Input's relationship to the values"
      },
      {
        "name": "values",
        "type": "[String]",
        "required": false,
        "description": "Values is an array of strings, which is compared against the input, for guard checking\nIt must be non-empty"
      }
    ]
  },
  "TektonDevV1NamespacedTaskRunSpecPodTemplateEnvItemsValueFromResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedTaskRunSpecWorkspacesItemsEmptyDirSizeLimit": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedTaskRunSpecWorkspacesItemsProjectedSourcesItemsDownwardApiItemsItemsResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedTaskRunStatusTaskSpecSidecarsItemsEnvItemsValueFromResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedTaskRunStatusTaskSpecStepsItemsEnvItemsValueFromResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TektonDevV1NamespacedTaskRunStatusTaskSpecStepTemplateEnvItemsValueFromResourceFieldRefDivisor": {
    "kind": "scalar"
  },
  "TrackNewObjectsInput": {
    "kind": "input",
    "description": "All input for the `trackNewObjects` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "ownerId",
        "type": "String",
        "required": false
      },
      {
        "name": "account",
        "type": "String",
        "required": false
      },
      {
        "name": "objectType",
        "type": "FbObjectType",
        "required": false
      },
      {
        "name": "ids",
        "type": "[String]",
        "required": false
      }
    ]
  },
  "UpdateArtifactInfoByArtifactIdInput": {
    "kind": "input",
    "description": "All input for the `updateArtifactInfoByArtifactId` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "artifactId",
        "type": "String!",
        "required": true
      },
      {
        "name": "artifactInfoPatch",
        "type": "ArtifactInfoPatch!",
        "required": true,
        "description": "An object where the defined keys will be set on the `ArtifactInfo` being updated."
      }
    ]
  },
  "UpdateFacebookInfoByUserIdInput": {
    "kind": "input",
    "description": "All input for the `updateFacebookInfoByUserId` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "userId",
        "type": "String!",
        "required": true
      },
      {
        "name": "facebookInfoPatch",
        "type": "FacebookInfoPatch!",
        "required": true,
        "description": "An object where the defined keys will be set on the `FacebookInfo` being updated."
      }
    ]
  },
  "UpdateProjectMembershipByUserIdAndProjectIdInput": {
    "kind": "input",
    "description": "All input for the `updateProjectMembershipByUserIdAndProjectId` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "userId",
        "type": "String!",
        "required": true
      },
      {
        "name": "projectId",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "projectMembershipPatch",
        "type": "ProjectMembershipPatch!",
        "required": true,
        "description": "An object where the defined keys will be set on the `ProjectMembership` being updated."
      }
    ]
  },
  "UpdateRoleByIdInput": {
    "kind": "input",
    "description": "All input for the `updateRoleById` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "id",
        "type": "BigInt!",
        "required": true
      },
      {
        "name": "rolePatch",
        "type": "RolePatch!",
        "required": true,
        "description": "An object where the defined keys will be set on the `Role` being updated."
      }
    ]
  },
  "UpdateStripeInfoByUserIdInput": {
    "kind": "input",
    "description": "All input for the `updateStripeInfoByUserId` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "userId",
        "type": "String!",
        "required": true
      },
      {
        "name": "stripeInfoPatch",
        "type": "StripeInfoPatch!",
        "required": true,
        "description": "An object where the defined keys will be set on the `StripeInfo` being updated."
      }
    ]
  },
  "UpdateTrackedObjectsInput": {
    "kind": "input",
    "description": "All input for the `updateTrackedObjects` mutation.",
    "fields": [
      {
        "name": "clientMutationId",
        "type": "String",
        "required": false,
        "description": "An arbitrary string value with no semantic meaning. Will be included in the\npayload verbatim. May be used to track mutations by the client."
      },
      {
        "name": "records",
        "type": "[FbTrackedObjectInputRecordInput]",
        "required": false
      }
    ]
  },
  "URL": {
    "kind": "scalar",
    "description": "A field whose value conforms to the standard URL format as specified in RFC3986: https://www.ietf.org/rfc/rfc3986.txt."
  },
  "UserAttributeCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserAttribute` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "name",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `name` field."
      },
      {
        "name": "value",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `value` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "longValue",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `longValue` field."
      }
    ]
  },
  "UserAttributeFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserAttribute` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "name",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `name` field."
      },
      {
        "name": "value",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `value` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "longValueHash",
        "type": "Base64EncodedBinaryFilter",
        "required": false,
        "description": "Filter by the object’s `longValueHash` field."
      },
      {
        "name": "longValueHashLowerCase",
        "type": "Base64EncodedBinaryFilter",
        "required": false,
        "description": "Filter by the object’s `longValueHashLowerCase` field."
      },
      {
        "name": "longValue",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `longValue` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[UserAttributeFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserAttributeFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserAttributeFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserAttributesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserAttribute`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "NAME_ASC"
      },
      {
        "name": "NAME_DESC"
      },
      {
        "name": "VALUE_ASC"
      },
      {
        "name": "VALUE_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "LONG_VALUE_ASC"
      },
      {
        "name": "LONG_VALUE_DESC"
      }
    ]
  },
  "UserConsentClientScopeCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserConsentClientScope` object types. All fields\nare tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "userConsentId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userConsentId` field."
      },
      {
        "name": "scopeId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `scopeId` field."
      }
    ]
  },
  "UserConsentClientScopeFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserConsentClientScope` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "userConsentId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userConsentId` field."
      },
      {
        "name": "scopeId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `scopeId` field."
      },
      {
        "name": "userConsentByUserConsentId",
        "type": "UserConsentFilter",
        "required": false,
        "description": "Filter by the object’s `userConsentByUserConsentId` relation."
      },
      {
        "name": "and",
        "type": "[UserConsentClientScopeFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserConsentClientScopeFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserConsentClientScopeFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserConsentClientScopesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserConsentClientScope`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "USER_CONSENT_ID_ASC"
      },
      {
        "name": "USER_CONSENT_ID_DESC"
      },
      {
        "name": "SCOPE_ID_ASC"
      },
      {
        "name": "SCOPE_ID_DESC"
      }
    ]
  },
  "UserConsentCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserConsent` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "clientId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `clientId` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "createdDate",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `createdDate` field."
      },
      {
        "name": "lastUpdatedDate",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `lastUpdatedDate` field."
      },
      {
        "name": "clientStorageProvider",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `clientStorageProvider` field."
      },
      {
        "name": "externalClientId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `externalClientId` field."
      }
    ]
  },
  "UserConsentFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserConsent` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "clientId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `clientId` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "createdDate",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `createdDate` field."
      },
      {
        "name": "lastUpdatedDate",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `lastUpdatedDate` field."
      },
      {
        "name": "clientStorageProvider",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `clientStorageProvider` field."
      },
      {
        "name": "externalClientId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `externalClientId` field."
      },
      {
        "name": "userConsentClientScopesByUserConsentId",
        "type": "UserConsentToManyUserConsentClientScopeFilter",
        "required": false,
        "description": "Filter by the object’s `userConsentClientScopesByUserConsentId` relation."
      },
      {
        "name": "userConsentClientScopesByUserConsentIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `userConsentClientScopesByUserConsentId` exist."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[UserConsentFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserConsentFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserConsentFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserConsentsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserConsent`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "CLIENT_ID_ASC"
      },
      {
        "name": "CLIENT_ID_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "CREATED_DATE_ASC"
      },
      {
        "name": "CREATED_DATE_DESC"
      },
      {
        "name": "LAST_UPDATED_DATE_ASC"
      },
      {
        "name": "LAST_UPDATED_DATE_DESC"
      },
      {
        "name": "CLIENT_STORAGE_PROVIDER_ASC"
      },
      {
        "name": "CLIENT_STORAGE_PROVIDER_DESC"
      },
      {
        "name": "EXTERNAL_CLIENT_ID_ASC"
      },
      {
        "name": "EXTERNAL_CLIENT_ID_DESC"
      }
    ]
  },
  "UserConsentToManyUserConsentClientScopeFilter": {
    "kind": "input",
    "description": "A filter to be used against many `UserConsentClientScope` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "UserConsentClientScopeFilter",
        "required": false,
        "description": "Every related `UserConsentClientScope` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "UserConsentClientScopeFilter",
        "required": false,
        "description": "Some related `UserConsentClientScope` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "UserConsentClientScopeFilter",
        "required": false,
        "description": "No related `UserConsentClientScope` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntitiesOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserEntity`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ID_ASC"
      },
      {
        "name": "ID_DESC"
      },
      {
        "name": "EMAIL_ASC"
      },
      {
        "name": "EMAIL_DESC"
      },
      {
        "name": "EMAIL_CONSTRAINT_ASC"
      },
      {
        "name": "EMAIL_CONSTRAINT_DESC"
      },
      {
        "name": "EMAIL_VERIFIED_ASC"
      },
      {
        "name": "EMAIL_VERIFIED_DESC"
      },
      {
        "name": "ENABLED_ASC"
      },
      {
        "name": "ENABLED_DESC"
      },
      {
        "name": "FEDERATION_LINK_ASC"
      },
      {
        "name": "FEDERATION_LINK_DESC"
      },
      {
        "name": "FIRST_NAME_ASC"
      },
      {
        "name": "FIRST_NAME_DESC"
      },
      {
        "name": "LAST_NAME_ASC"
      },
      {
        "name": "LAST_NAME_DESC"
      },
      {
        "name": "REALM_ID_ASC"
      },
      {
        "name": "REALM_ID_DESC"
      },
      {
        "name": "USERNAME_ASC"
      },
      {
        "name": "USERNAME_DESC"
      },
      {
        "name": "CREATED_TIMESTAMP_ASC"
      },
      {
        "name": "CREATED_TIMESTAMP_DESC"
      },
      {
        "name": "SERVICE_ACCOUNT_CLIENT_LINK_ASC"
      },
      {
        "name": "SERVICE_ACCOUNT_CLIENT_LINK_DESC"
      },
      {
        "name": "NOT_BEFORE_ASC"
      },
      {
        "name": "NOT_BEFORE_DESC"
      }
    ]
  },
  "UserEntityCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserEntity` object types. All fields are tested\nfor equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `id` field."
      },
      {
        "name": "email",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `email` field."
      },
      {
        "name": "emailConstraint",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `emailConstraint` field."
      },
      {
        "name": "emailVerified",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `emailVerified` field."
      },
      {
        "name": "enabled",
        "type": "Boolean",
        "required": false,
        "description": "Checks for equality with the object’s `enabled` field."
      },
      {
        "name": "federationLink",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `federationLink` field."
      },
      {
        "name": "firstName",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `firstName` field."
      },
      {
        "name": "lastName",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `lastName` field."
      },
      {
        "name": "realmId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `realmId` field."
      },
      {
        "name": "username",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `username` field."
      },
      {
        "name": "createdTimestamp",
        "type": "BigInt",
        "required": false,
        "description": "Checks for equality with the object’s `createdTimestamp` field."
      },
      {
        "name": "serviceAccountClientLink",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `serviceAccountClientLink` field."
      },
      {
        "name": "notBefore",
        "type": "Int",
        "required": false,
        "description": "Checks for equality with the object’s `notBefore` field."
      }
    ]
  },
  "UserEntityFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserEntity` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "id",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `id` field."
      },
      {
        "name": "email",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `email` field."
      },
      {
        "name": "emailConstraint",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `emailConstraint` field."
      },
      {
        "name": "emailVerified",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `emailVerified` field."
      },
      {
        "name": "enabled",
        "type": "BooleanFilter",
        "required": false,
        "description": "Filter by the object’s `enabled` field."
      },
      {
        "name": "federationLink",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `federationLink` field."
      },
      {
        "name": "firstName",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `firstName` field."
      },
      {
        "name": "lastName",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `lastName` field."
      },
      {
        "name": "realmId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `realmId` field."
      },
      {
        "name": "username",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `username` field."
      },
      {
        "name": "createdTimestamp",
        "type": "BigIntFilter",
        "required": false,
        "description": "Filter by the object’s `createdTimestamp` field."
      },
      {
        "name": "serviceAccountClientLink",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `serviceAccountClientLink` field."
      },
      {
        "name": "notBefore",
        "type": "IntFilter",
        "required": false,
        "description": "Filter by the object’s `notBefore` field."
      },
      {
        "name": "projectMembershipsByUserId",
        "type": "UserEntityToManyProjectMembershipFilter",
        "required": false,
        "description": "Filter by the object’s `projectMembershipsByUserId` relation."
      },
      {
        "name": "projectMembershipsByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `projectMembershipsByUserId` exist."
      },
      {
        "name": "customUrlsByOwner",
        "type": "UserEntityToManyCustomUrlFilter",
        "required": false,
        "description": "Filter by the object’s `customUrlsByOwner` relation."
      },
      {
        "name": "customUrlsByOwnerExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `customUrlsByOwner` exist."
      },
      {
        "name": "profilePictureByUserId",
        "type": "ProfilePictureFilter",
        "required": false,
        "description": "Filter by the object’s `profilePictureByUserId` relation."
      },
      {
        "name": "profilePictureByUserIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `profilePictureByUserId` exists."
      },
      {
        "name": "projectsByOwner",
        "type": "UserEntityToManyProjectFilter",
        "required": false,
        "description": "Filter by the object’s `projectsByOwner` relation."
      },
      {
        "name": "projectsByOwnerExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `projectsByOwner` exist."
      },
      {
        "name": "facebookInfoByUserId",
        "type": "FacebookInfoFilter",
        "required": false,
        "description": "Filter by the object’s `facebookInfoByUserId` relation."
      },
      {
        "name": "facebookInfoByUserIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `facebookInfoByUserId` exists."
      },
      {
        "name": "fbAdSpendRecordsByOwner",
        "type": "UserEntityToManyFbAdSpendRecordFilter",
        "required": false,
        "description": "Filter by the object’s `fbAdSpendRecordsByOwner` relation."
      },
      {
        "name": "fbAdSpendRecordsByOwnerExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `fbAdSpendRecordsByOwner` exist."
      },
      {
        "name": "fbBudgetRecordsByOwner",
        "type": "UserEntityToManyFbBudgetRecordFilter",
        "required": false,
        "description": "Filter by the object’s `fbBudgetRecordsByOwner` relation."
      },
      {
        "name": "fbBudgetRecordsByOwnerExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `fbBudgetRecordsByOwner` exist."
      },
      {
        "name": "fbJsonBlobsByOwner",
        "type": "UserEntityToManyFbJsonBlobFilter",
        "required": false,
        "description": "Filter by the object’s `fbJsonBlobsByOwner` relation."
      },
      {
        "name": "fbJsonBlobsByOwnerExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `fbJsonBlobsByOwner` exist."
      },
      {
        "name": "fbTrackedObjectsByOwner",
        "type": "UserEntityToManyFbTrackedObjectFilter",
        "required": false,
        "description": "Filter by the object’s `fbTrackedObjectsByOwner` relation."
      },
      {
        "name": "fbTrackedObjectsByOwnerExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `fbTrackedObjectsByOwner` exist."
      },
      {
        "name": "stripeInfoByUserId",
        "type": "StripeInfoFilter",
        "required": false,
        "description": "Filter by the object’s `stripeInfoByUserId` relation."
      },
      {
        "name": "stripeInfoByUserIdExists",
        "type": "Boolean",
        "required": false,
        "description": "A related `stripeInfoByUserId` exists."
      },
      {
        "name": "credentialsByUserId",
        "type": "UserEntityToManyCredentialFilter",
        "required": false,
        "description": "Filter by the object’s `credentialsByUserId` relation."
      },
      {
        "name": "credentialsByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `credentialsByUserId` exist."
      },
      {
        "name": "federatedIdentitiesByUserId",
        "type": "UserEntityToManyFederatedIdentityFilter",
        "required": false,
        "description": "Filter by the object’s `federatedIdentitiesByUserId` relation."
      },
      {
        "name": "federatedIdentitiesByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `federatedIdentitiesByUserId` exist."
      },
      {
        "name": "userAttributesByUserId",
        "type": "UserEntityToManyUserAttributeFilter",
        "required": false,
        "description": "Filter by the object’s `userAttributesByUserId` relation."
      },
      {
        "name": "userAttributesByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `userAttributesByUserId` exist."
      },
      {
        "name": "userConsentsByUserId",
        "type": "UserEntityToManyUserConsentFilter",
        "required": false,
        "description": "Filter by the object’s `userConsentsByUserId` relation."
      },
      {
        "name": "userConsentsByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `userConsentsByUserId` exist."
      },
      {
        "name": "userGroupMembershipsByUserId",
        "type": "UserEntityToManyUserGroupMembershipFilter",
        "required": false,
        "description": "Filter by the object’s `userGroupMembershipsByUserId` relation."
      },
      {
        "name": "userGroupMembershipsByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `userGroupMembershipsByUserId` exist."
      },
      {
        "name": "userRequiredActionsByUserId",
        "type": "UserEntityToManyUserRequiredActionFilter",
        "required": false,
        "description": "Filter by the object’s `userRequiredActionsByUserId` relation."
      },
      {
        "name": "userRequiredActionsByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `userRequiredActionsByUserId` exist."
      },
      {
        "name": "userRoleMappingsByUserId",
        "type": "UserEntityToManyUserRoleMappingFilter",
        "required": false,
        "description": "Filter by the object’s `userRoleMappingsByUserId` relation."
      },
      {
        "name": "userRoleMappingsByUserIdExist",
        "type": "Boolean",
        "required": false,
        "description": "Some related `userRoleMappingsByUserId` exist."
      },
      {
        "name": "and",
        "type": "[UserEntityFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserEntityFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserEntityToManyCredentialFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Credential` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "CredentialFilter",
        "required": false,
        "description": "Every related `Credential` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "CredentialFilter",
        "required": false,
        "description": "Some related `Credential` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "CredentialFilter",
        "required": false,
        "description": "No related `Credential` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyCustomUrlFilter": {
    "kind": "input",
    "description": "A filter to be used against many `CustomUrl` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "CustomUrlFilter",
        "required": false,
        "description": "Every related `CustomUrl` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "CustomUrlFilter",
        "required": false,
        "description": "Some related `CustomUrl` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "CustomUrlFilter",
        "required": false,
        "description": "No related `CustomUrl` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyFbAdSpendRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against many `FbAdSpendRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "FbAdSpendRecordFilter",
        "required": false,
        "description": "Every related `FbAdSpendRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "FbAdSpendRecordFilter",
        "required": false,
        "description": "Some related `FbAdSpendRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "FbAdSpendRecordFilter",
        "required": false,
        "description": "No related `FbAdSpendRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyFbBudgetRecordFilter": {
    "kind": "input",
    "description": "A filter to be used against many `FbBudgetRecord` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "FbBudgetRecordFilter",
        "required": false,
        "description": "Every related `FbBudgetRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "FbBudgetRecordFilter",
        "required": false,
        "description": "Some related `FbBudgetRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "FbBudgetRecordFilter",
        "required": false,
        "description": "No related `FbBudgetRecord` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyFbJsonBlobFilter": {
    "kind": "input",
    "description": "A filter to be used against many `FbJsonBlob` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "FbJsonBlobFilter",
        "required": false,
        "description": "Every related `FbJsonBlob` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "FbJsonBlobFilter",
        "required": false,
        "description": "Some related `FbJsonBlob` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "FbJsonBlobFilter",
        "required": false,
        "description": "No related `FbJsonBlob` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyFbTrackedObjectFilter": {
    "kind": "input",
    "description": "A filter to be used against many `FbTrackedObject` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "FbTrackedObjectFilter",
        "required": false,
        "description": "Every related `FbTrackedObject` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "FbTrackedObjectFilter",
        "required": false,
        "description": "Some related `FbTrackedObject` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "FbTrackedObjectFilter",
        "required": false,
        "description": "No related `FbTrackedObject` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyFederatedIdentityFilter": {
    "kind": "input",
    "description": "A filter to be used against many `FederatedIdentity` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "FederatedIdentityFilter",
        "required": false,
        "description": "Every related `FederatedIdentity` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "FederatedIdentityFilter",
        "required": false,
        "description": "Some related `FederatedIdentity` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "FederatedIdentityFilter",
        "required": false,
        "description": "No related `FederatedIdentity` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyProjectFilter": {
    "kind": "input",
    "description": "A filter to be used against many `Project` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "ProjectFilter",
        "required": false,
        "description": "Every related `Project` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "ProjectFilter",
        "required": false,
        "description": "Some related `Project` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "ProjectFilter",
        "required": false,
        "description": "No related `Project` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyProjectMembershipFilter": {
    "kind": "input",
    "description": "A filter to be used against many `ProjectMembership` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Every related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "Some related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "ProjectMembershipFilter",
        "required": false,
        "description": "No related `ProjectMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyUserAttributeFilter": {
    "kind": "input",
    "description": "A filter to be used against many `UserAttribute` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "UserAttributeFilter",
        "required": false,
        "description": "Every related `UserAttribute` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "UserAttributeFilter",
        "required": false,
        "description": "Some related `UserAttribute` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "UserAttributeFilter",
        "required": false,
        "description": "No related `UserAttribute` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyUserConsentFilter": {
    "kind": "input",
    "description": "A filter to be used against many `UserConsent` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "UserConsentFilter",
        "required": false,
        "description": "Every related `UserConsent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "UserConsentFilter",
        "required": false,
        "description": "Some related `UserConsent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "UserConsentFilter",
        "required": false,
        "description": "No related `UserConsent` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyUserGroupMembershipFilter": {
    "kind": "input",
    "description": "A filter to be used against many `UserGroupMembership` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "UserGroupMembershipFilter",
        "required": false,
        "description": "Every related `UserGroupMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "UserGroupMembershipFilter",
        "required": false,
        "description": "Some related `UserGroupMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "UserGroupMembershipFilter",
        "required": false,
        "description": "No related `UserGroupMembership` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyUserRequiredActionFilter": {
    "kind": "input",
    "description": "A filter to be used against many `UserRequiredAction` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "UserRequiredActionFilter",
        "required": false,
        "description": "Every related `UserRequiredAction` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "UserRequiredActionFilter",
        "required": false,
        "description": "Some related `UserRequiredAction` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "UserRequiredActionFilter",
        "required": false,
        "description": "No related `UserRequiredAction` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserEntityToManyUserRoleMappingFilter": {
    "kind": "input",
    "description": "A filter to be used against many `UserRoleMapping` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "every",
        "type": "UserRoleMappingFilter",
        "required": false,
        "description": "Every related `UserRoleMapping` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "some",
        "type": "UserRoleMappingFilter",
        "required": false,
        "description": "Some related `UserRoleMapping` matches the filter criteria. All fields are combined with a logical ‘and.’"
      },
      {
        "name": "none",
        "type": "UserRoleMappingFilter",
        "required": false,
        "description": "No related `UserRoleMapping` matches the filter criteria. All fields are combined with a logical ‘and.’"
      }
    ]
  },
  "UserGroupMembershipCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserGroupMembership` object types. All fields\nare tested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "groupId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `groupId` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "membershipType",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `membershipType` field."
      }
    ]
  },
  "UserGroupMembershipFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserGroupMembership` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "groupId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `groupId` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "membershipType",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `membershipType` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[UserGroupMembershipFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserGroupMembershipFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserGroupMembershipFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserGroupMembershipsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserGroupMembership`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "GROUP_ID_ASC"
      },
      {
        "name": "GROUP_ID_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "MEMBERSHIP_TYPE_ASC"
      },
      {
        "name": "MEMBERSHIP_TYPE_DESC"
      }
    ]
  },
  "UserRequiredActionCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserRequiredAction` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      },
      {
        "name": "requiredAction",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `requiredAction` field."
      }
    ]
  },
  "UserRequiredActionFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserRequiredAction` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "requiredAction",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `requiredAction` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[UserRequiredActionFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserRequiredActionFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserRequiredActionFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserRequiredActionsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserRequiredAction`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      },
      {
        "name": "REQUIRED_ACTION_ASC"
      },
      {
        "name": "REQUIRED_ACTION_DESC"
      }
    ]
  },
  "UserRoleMappingCondition": {
    "kind": "input",
    "description": "A condition to be used against `UserRoleMapping` object types. All fields are\ntested for equality and combined with a logical ‘and.’",
    "fields": [
      {
        "name": "roleId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `roleId` field."
      },
      {
        "name": "userId",
        "type": "String",
        "required": false,
        "description": "Checks for equality with the object’s `userId` field."
      }
    ]
  },
  "UserRoleMappingFilter": {
    "kind": "input",
    "description": "A filter to be used against `UserRoleMapping` object types. All fields are combined with a logical ‘and.’",
    "fields": [
      {
        "name": "roleId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `roleId` field."
      },
      {
        "name": "userId",
        "type": "StringFilter",
        "required": false,
        "description": "Filter by the object’s `userId` field."
      },
      {
        "name": "userEntityByUserId",
        "type": "UserEntityFilter",
        "required": false,
        "description": "Filter by the object’s `userEntityByUserId` relation."
      },
      {
        "name": "and",
        "type": "[UserRoleMappingFilter!]",
        "required": false,
        "description": "Checks for all expressions in this list."
      },
      {
        "name": "or",
        "type": "[UserRoleMappingFilter!]",
        "required": false,
        "description": "Checks for any expressions in this list."
      },
      {
        "name": "not",
        "type": "UserRoleMappingFilter",
        "required": false,
        "description": "Negates the expression."
      }
    ]
  },
  "UserRoleMappingsOrderBy": {
    "kind": "enum",
    "description": "Methods to use when ordering `UserRoleMapping`.",
    "values": [
      {
        "name": "NATURAL"
      },
      {
        "name": "PRIMARY_KEY_ASC"
      },
      {
        "name": "PRIMARY_KEY_DESC"
      },
      {
        "name": "ROLE_ID_ASC"
      },
      {
        "name": "ROLE_ID_DESC"
      },
      {
        "name": "USER_ID_ASC"
      },
      {
        "name": "USER_ID_DESC"
      }
    ]
  },
  "UUID": {
    "kind": "scalar",
    "description": "A universally unique identifier as defined by [RFC 4122](https://tools.ietf.org/html/rfc4122)."
  },
  "WebglBuildState": {
    "kind": "enum",
    "values": [
      {
        "name": "published",
        "description": "Public; a URL can play it."
      },
      {
        "name": "preparing",
        "description": "Being copied to public delivery."
      },
      {
        "name": "withdrawn",
        "description": "Was public and no longer is."
      },
      {
        "name": "unpublished",
        "description": "Never published."
      }
    ]
  },
  "WebglUrlMode": {
    "kind": "enum",
    "description": "What a WebGL URL plays.",
    "values": [
      {
        "name": "latest",
        "description": "The project's own URL: the newest successful WebGL build, published automatically."
      },
      {
        "name": "project",
        "description": "A link: whatever the project's own URL plays."
      },
      {
        "name": "pinned",
        "description": "One chosen build, until another is selected."
      }
    ]
  },
  "WorkspaceClaimInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1WorkspaceClaimSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1WorkspaceClaimStatusInput",
        "required": false
      }
    ]
  },
  "WorkspaceEntitlementInput": {
    "kind": "input",
    "fields": [
      {
        "name": "apiVersion",
        "type": "String",
        "required": false,
        "description": "APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources"
      },
      {
        "name": "kind",
        "type": "String",
        "required": false,
        "description": "Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds"
      },
      {
        "name": "metadata",
        "type": "machineryPkgApisMetaV1ObjectMetaInput",
        "required": false
      },
      {
        "name": "spec",
        "type": "Buildalpha1WorkspaceEntitlementSpecInput!",
        "required": true
      },
      {
        "name": "status",
        "type": "Buildalpha1WorkspaceEntitlementStatusInput",
        "required": false
      }
    ]
  }
};
