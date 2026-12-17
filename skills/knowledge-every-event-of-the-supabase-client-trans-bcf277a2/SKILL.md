---
name: knowledge-every-event-of-the-supabase-client-trans-bcf277a2
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every event of the supabase-client transport

### transportEvent supabase-client/authOnAuthStateChange
Fires on every Supabase Auth state transition — initial session, sign-in, sign-out, token refresh, user update, password recovery and MFA challenge verification.

#### Facts
Family: auth; built by the agent menaechmus.
The handler input may read the event scope fields: event.event, event.session.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "authOnAuthStateChange", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.supabase-client.authOnAuthStateChange (OnAuthStateChange)
DSL:
```
name: OnAuthStateChange
transport: supabase-client
spec:
  type: authOnAuthStateChange
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.session, { "access_token": "", "refresh_token": "", "token_type":
      "", "user": { "id": "" } }).user.id, "items": [], "payload": event.event, "secret": "",
      "threshold": 0 }}
```
Swift:
```
--- Package.swift
                .product(name: "Auth", package: "supabase-swift"),
...
                .product(name: "Auth", package: "supabase-swift"),
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
import Auth
...
    public struct OnAuthStateChangeSession: Codable, Hashable, Sendable {

        public var accessToken: String
        public var refreshToken: String
        public var expiresIn: Int64?
        public var expiresAt: Int64?
        public var tokenType: String
        public var providerToken: String?
        public var providerRefreshToken: String?
        public var user: OnAuthStateChangeSessionUser

        public init(
            accessToken: String,
            refreshToken: String,
            expiresIn: Int64? = nil,
            expiresAt: Int64? = nil,
            tokenType: String,
            providerToken: String? = nil,
            providerRefreshToken: String? = nil,
            user: OnAuthStateChangeSessionUser
        ) {
            self.accessToken = accessToken
            self.refreshToken = refreshToken
            self.expiresIn = expiresIn
            self.expiresAt = expiresAt
            self.tokenType = tokenType
            self.providerToken = providerToken
            self.providerRefreshToken = providerRefreshToken
            self.user = user
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case accessToken = "access_token"
            case refreshToken = "refresh_token"
            case expiresIn = "expires_in"
            case expiresAt = "expires_at"
            case tokenType = "token_type"
            case providerToken = "provider_token"
            case providerRefreshToken = "provider_refresh_token"
            case user
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(accessToken, forKey: .accessToken)
            try container.encode(refreshToken, forKey: .refreshToken)
            try container.encodeIfPresent(expiresIn, forKey: .expiresIn)
            try container.encodeIfPresent(expiresAt, forKey: .expiresAt)
            try container.encode(tokenType, forKey: .tokenType)
            try container.encodeIfPresent(providerToken, forKey: .providerToken)
            try container.encodeIfPresent(providerRefreshToken, forKey: .providerRefreshToken)
            try container.encode(user, forKey: .user)
        }
    }

    /// The zero value of OnAuthStateChangeSession: every required field at the zero of its own
    /// type, every optional field absent.
    public static func OnAuthStateChangeSessionZero() -> OnAuthStateChangeSession {
        return OnAuthStateChangeSession(
            accessToken: "",
            refreshToken: "",
            tokenType: "",
            user: OnAuthStateChangeSessionUserZero()
        )
    }
...
    public struct OnAuthStateChangeSessionUser: Codable, Hashable, Sendable {
...
        public var id: UUID
        public var aud: String?
        public var role: String?
        public var email: String?
        public var phone: String?
        public var emailConfirmedAt: String?
        public var phoneConfirmedAt: String?
        public var confirmedAt: String?
        public var confirmationSentAt: String?
        public var recoverySentAt: String?
        public var emailChangeSentAt: String?
        public var lastSignInAt: String?
        public var createdAt: String?
        public var updatedAt: String?
        public var appMetadata: [String: AnyCodable]?
        public var userMetadata: [String: AnyCodable]?
        public var identities: [OnAuthStateChangeSessionUserIdentities]?
        public var factors: [OnAuthStateChangeSessionUserFactors]?
        public var isAnonymous: Bool?
        public var isSsoUser: Bool?
        public var newEmail: String?
        public var newPhone: String?
        public var invitedAt: String?
        public var actionLink: String?
        public var bannedUntil: String?
        public var deletedAt: String?

        public init(
            id: UUID,
            aud: String? = nil,
            role: String? = nil,
            email: String? = nil,
            phone: String? = nil,
            emailConfirmedAt: String? = nil,
            phoneConfirmedAt: String? = nil,
            confirmedAt: String? = nil,
            confirmationSentAt: String? = nil,
            recoverySentAt: String? = nil,
            emailChangeSentAt: String? = nil,
            lastSignInAt: String? = nil,
            createdAt: String? = nil,
            updatedAt: String? = nil,
            appMetadata: [String: AnyCodable]? = nil,
            userMetadata: [String: AnyCodable]? = nil,
            identities: [OnAuthStateChangeSessionUserIdentities]? = nil,
            factors: [OnAuthStateChangeSessionUserFactors]? = nil,
            isAnonymous: Bool? = nil,
            isSsoUser: Bool? = nil,
            newEmail: String? = nil,
            newPhone: String? = nil,
            invitedAt: String? = nil,
            actionLink: String? = nil,
            bannedUntil: String? = nil,
            deletedAt: String? = nil
        ) {
            self.id = id
            self.aud = aud
            self.role = role
            self.email = email
            self.phone = phone
            self.emailConfirmedAt = emailConfirmedAt
            self.phoneConfirmedAt = phoneConfirmedAt
            self.confirmedAt = confirmedAt
            self.confirmationSentAt = confirmationSentAt
            self.recoverySentAt = recoverySentAt
            self.emailChangeSentAt = emailChangeSentAt
            self.lastSignInAt = lastSignInAt
            self.createdAt = createdAt
            self.updatedAt = updatedAt
            self.appMetadata = appMetadata
            self.userMetadata = userMetadata
            self.identities = identities
            self.factors = factors
            self.isAnonymous = isAnonymous
            self.isSsoUser = isSsoUser
            self.newEmail = newEmail
            self.newPhone = newPhone
            self.invitedAt = invitedAt
            self.actionLink = actionLink
            self.bannedUntil = bannedUntil
            self.deletedAt = deletedAt
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case id
            case aud
            case role
            case email
            case phone
            case emailConfirmedAt = "email_confirmed_at"
            case phoneConfirmedAt = "phone_confirmed_at"
            case confirmedAt = "confirmed_at"
            case confirmationSentAt = "confirmation_sent_at"
            case recoverySentAt = "recovery_sent_at"
            case emailChangeSentAt = "email_change_sent_at"
            case lastSignInAt = "last_sign_in_at"
            case createdAt = "created_at"
            case updatedAt = "updated_at"
            case appMetadata = "app_metadata"
            case userMetadata = "user_metadata"
            case identities
            case factors
            case isAnonymous = "is_anonymous"
            case isSsoUser = "is_sso_user"
            case newEmail = "new_email"
            case newPhone = "new_phone"
            case invitedAt = "invited_at"
            case actionLink = "action_link"
            case bannedUntil = "banned_until"
            case deletedAt = "deleted_at"
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(id.uuidString.lowercased(), forKey: .id)
            try container.encodeIfPresent(aud, forKey: .aud)
            try container.encodeIfPresent(role, forKey: .role)
            try container.encodeIfPresent(email, forKey: .email)
            try container.encodeIfPresent(phone, forKey: .phone)
            try container.encodeIfPresent(emailConfirmedAt, forKey: .emailConfirmedAt)
            try container.encodeIfPresent(phoneConfirmedAt, forKey: .phoneConfirmedAt)
            try container.encodeIfPresent(confirmedAt, forKey: .confirmedAt)
            try container.encodeIfPresent(confirmationSentAt, forKey: .confirmationSentAt)
            try container.encodeIfPresent(recoverySentAt, forKey: .recoverySentAt)
            try container.encodeIfPresent(emailChangeSentAt, forKey: .emailChangeSentAt)
            try container.encodeIfPresent(lastSignInAt, forKey: .lastSignInAt)
            try container.encodeIfPresent(createdAt, forKey: .createdAt)
            try container.encodeIfPresent(updatedAt, forKey: .updatedAt)
            try container.encodeIfPresent(appMetadata, forKey: .appMetadata)
            try container.encodeIfPresent(userMetadata, forKey: .userMetadata)
            try container.encodeIfPresent(identities, forKey: .identities)
            try container.encodeIfPresent(factors, forKey: .factors)
            try container.encodeIfPresent(isAnonymous, forKey: .isAnonymous)
            try container.encodeIfPresent(isSsoUser, forKey: .isSsoUser)
            try container.encodeIfPresent(newEmail, forKey: .newEmail)
            try container.encodeIfPresent(newPhone, forKey: .newPhone)
            try container.encodeIfPresent(invitedAt, forKey: .invitedAt)
            try container.encodeIfPresent(actionLink, forKey: .actionLink)
            try container.encodeIfPresent(bannedUntil, forKey: .bannedUntil)
            try container.encodeIfPresent(deletedAt, forKey: .deletedAt)
        }
    }

    /// The zero value of OnAuthStateChangeSessionUser: every required field at the zero of its
    /// own type, every optional field absent.
    public static func OnAuthStateChangeSessionUserZero() -> OnAuthStateChangeSessionUser {
        return OnAuthStateChangeSessionUser(
            id: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
        )
    }

    public struct OnAuthStateChangeSessionUserIdentities: Codable, Hashable, Sendable {

        public var id: String
        public var userId: UUID
        public var identityId: UUID
        public var provider: String
        public var identityData: [String: AnyCodable]?
        public var createdAt: String?
        public var lastSignInAt: String?
        public var updatedAt: String?

        public init(
            id: String,
            userId: UUID,
            identityId: UUID,
            provider: String,
            identityData: [String: AnyCodable]? = nil,
            createdAt: String? = nil,
            lastSignInAt: String? = nil,
            updatedAt: String? = nil
        ) {
            self.id = id
            self.userId = userId
            self.identityId = identityId
            self.provider = provider
            self.identityData = identityData
            self.createdAt = createdAt
            self.lastSignInAt = lastSignInAt
            self.updatedAt = updatedAt
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case id
            case userId = "user_id"
            case identityId = "identity_id"
            case provider
            case identityData = "identity_data"
            case createdAt = "created_at"
            case lastSignInAt = "last_sign_in_at"
            case updatedAt = "updated_at"
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(id, forKey: .id)
            try container.encode(userId.uuidString.lowercased(), forKey: .userId)
            try container.encode(identityId.uuidString.lowercased(), forKey: .identityId)
            try container.encode(provider, forKey: .provider)
            try container.encodeIfPresent(identityData, forKey: .identityData)
            try container.encodeIfPresent(createdAt, forKey: .createdAt)
            try container.encodeIfPresent(lastSignInAt, forKey: .lastSignInAt)
            try container.encodeIfPresent(updatedAt, forKey: .updatedAt)
        }
    }

    /// The zero value of OnAuthStateChangeSessionUserIdentities: every required field at the
    /// zero of its own type, every optional field absent.
    public static func OnAuthStateChangeSessionUserIdentitiesZero()
        -> OnAuthStateChangeSessionUserIdentities {
        return OnAuthStateChangeSessionUserIdentities(
            id: "",
            userId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            identityId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            provider: ""
        )
    }

    public struct OnAuthStateChangeSessionUserFactors: Codable, Hashable, Sendable {

        public var id: String
        public var friendlyName: String?
        public var factorType: String
        public var status: String
        public var phone: String?
        public var createdAt: String?
        public var updatedAt: String?
        public var lastChallengedAt: String?

        public init(
            id: String,
            friendlyName: String? = nil,
            factorType: String,
            status: String,
            phone: String? = nil,
            createdAt: String? = nil,
            updatedAt: String? = nil,
            lastChallengedAt: String? = nil
        ) {
            self.id = id
            self.friendlyName = friendlyName
            self.factorType = factorType
            self.status = status
            self.phone = phone
            self.createdAt = createdAt
            self.updatedAt = updatedAt
            self.lastChallengedAt = lastChallengedAt
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case id
            case friendlyName = "friendly_name"
            case factorType = "factor_type"
            case status
            case phone
            case createdAt = "created_at"
            case updatedAt = "updated_at"
            case lastChallengedAt = "last_challenged_at"
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(id, forKey: .id)
            try container.encodeIfPresent(friendlyName, forKey: .friendlyName)
            try container.encode(factorType, forKey: .factorType)
            try container.encode(status, forKey: .status)
            try container.encodeIfPresent(phone, forKey: .phone)
            try container.encodeIfPresent(createdAt, forKey: .createdAt)
            try container.encodeIfPresent(updatedAt, forKey: .updatedAt)
            try container.encodeIfPresent(lastChallengedAt, forKey: .lastChallengedAt)
        }
    }

    /// The zero value of OnAuthStateChangeSessionUserFactors: every required field at the zero
    /// of its own type, every optional field absent.
    public static func OnAuthStateChangeSessionUserFactorsZero()
        -> OnAuthStateChangeSessionUserFactors {
        return OnAuthStateChangeSessionUserFactors(
            id: "",
            factorType: "",
            status: ""
        )
    }
...
        let auth_OnAuthStateChange = try supabase.client(config).auth
        let task_OnAuthStateChange = Task {
            for await (x1, x2) in auth_OnAuthStateChange.authStateChanges {
                do {
                    let event = (
                        event: x1.rawValue,
                        session: try x2.map {
                            try Runtime.jsonDecoder()
                                .decode(
                                    OnAuthStateChangeSession.self,
                                    from: Runtime.jsonEncoder().encode(try supabaseSession($0))
                                )
                        }
                    )
                    _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                        .callAsFunction(
                        input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Input(
                            userId: (event.session ?? OnAuthStateChangeSession(
                                accessToken: "",
                                refreshToken: "",
                                tokenType: "",
                                user: OnAuthStateChangeSessionUser(
                                    id: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
                                )
                            )).user.id.uuidString.lowercased(),
                            items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                            payload: event.event,
                            secret: "",
                            threshold: 0
                        )
                    )
                } catch {
                    Runtime.reportRejectedEvent("OnAuthStateChange", error)
                }
            }
        }
        let OnAuthStateChange: () -> Void = { task_OnAuthStateChange.cancel() }
...
                "OnAuthStateChange": OnAuthStateChange,
--- Sources/Runtime/Supabase.swift
import Auth
...
            auth: SupabaseClientOptions.AuthOptions(
                storageKey: settings?.auth?.storageKey,
                flowType: settings?.auth?.flowType == "implicit" ? .implicit : .pkce,
                autoRefreshToken: settings?.auth?.autoRefreshToken ?? true
            ),
...
}

// The SDK reads snake_case JSON back into its camelCase models, so a
// declared object handed to one crosses through a coder configured the
// way the SDK configures its own.
private let supabaseSdkDecoder: JSONDecoder = {
    let decoder = JSONDecoder()
    decoder.keyDecodingStrategy = .convertFromSnakeCase
    decoder.dateDecodingStrategy = .iso8601
    return decoder
}()

// GoTrue types a free-form payload as its own JSON value. The keys are the
// author's own, so the crossing keeps them exactly as written.
public func supabaseAnyJSON(_ value: Any?) throws -> [String: AnyJSON] {
    let data = try Runtime.jsonEncoder().encode(AnyCodable(value))
    return try Runtime.jsonDecoder().decode([String: AnyJSON].self, from: data)
}

// A session counts its lifetime in whole seconds, while the SDK holds both
// marks as fractional intervals and computes them off its own clock.
public func supabaseSession(_ session: Session) throws -> AnyCodable {
    let field = try supabaseSdkField(session)
    guard case var .object(fields) = field.value else {
        return field
    }
    fields["expires_in"] = AnyCodable(AnyCodable.JSONValue.int(Int(session.expiresIn)))
    fields["expires_at"] = AnyCodable(AnyCodable.JSONValue.int(Int(session.expiresAt)))
    return AnyCodable(AnyCodable.JSONValue.object(fields))
}

public func supabaseSession(_ session: Session?) throws -> AnyCodable {
    guard let present = session else {
        return AnyCodable(AnyCodable.JSONValue.null)
    }
    return try supabaseSession(present)
}

public func supabaseIdentity(_ value: Any?) throws -> UserIdentity {
    let data = try Runtime.jsonEncoder().encode(AnyCodable(value))
    return try supabaseSdkDecoder.decode(UserIdentity.self, from: data)
```
Imports: import Auth
Runtime helpers: jsonDecoder, jsonEncoder, reportRejectedEvent

#### Rules the validators hold it to
- Refused with "Path transport "http" does not match parent transport kind "firebase-functions"": Every event envelope `{ name, transport, spec }` repeats the transport kind in `transport`, and it must equal the `kind` of the transport that holds it.
- Refused with "Event spec is required": The event carries no `spec`. Every event names its trigger and its handler there.
- Refused with "Invalid event type "onRequest". Valid types: httpsOnRequest, httpsOnCall": `spec.type` picks the trigger, and only the types the message lists exist. Write the spec the event type declares.
- Refused with "Event type "messagingOnBackgroundMessage" is not supported for Swift frontends": The event type exists only on some platforms. Pick a type available on this platform, or move the listener to a frontend of a platform that has it.
- Refused with "Handler call is required": Every event routes to a block: `handler.call` names it, `#/BlockName` in this graph or `<versionId>.yaml#/BlockName` in a declared dependency.
- Refused with "Event "GetUser" references non-existent block "LoadUser"": `handler.call` names a block that does not exist. Take the ref from the blocks the transport read lists, or have the block built first.
- Refused with "Handler input is required": `handler.input` builds the input of the handler block from the event scope. A block whose input is `void` takes `"${void}"`.
- Refused with "Handler input must be a valid expression or JSON literal": The handler `input` is neither `${…}` nor a JSON literal. Write the expression that builds the block input from the event scope (`request.*` for HTTP).
- Refused with "Handler input type "{ id: string }" does not match block input type "{ name: string }": missing required property "name"": What the handler builds out of the event scope does not fit the handler block's declared input. Build the object field by field from the scope (`request.body`, `request.params`, `request.query`, `request.headers` for HTTP), with the names and types the block declares.
- Refused with "Handler block expects callbacks: onProgress": The handler block declares callbacks the event does not wire. Wire every declared callback in `handler.callbacks`: the block's callback name to `request.send` (HTTP streaming) or to a callback the transport declares.
- Refused with "handler wires 'ok: request.send' but block does not declare callback 'ok'": The event wires a streaming callback the block never declares. Wire only the callbacks the handler block declares.
- Refused with "request.send callbacks are not supported on httpsOnCall — callable functions return a single value": A callable answers once. Return the value from the block instead of streaming it.
- Refused with "Option "region" must not be empty": A blank option or config value. Remove the key or give it a value.
- Refused with "Option "cpu" of event "TestEvent" of transport "T" must be a number or "gcf_gen1", but is "gcf_gen2". Write a number such as 1, or "gcf_gen1".": An option is written into the deployment as a literal, so it is a value of the shape the message names, never a variable or a call: one of the listed members for `memory`, `ingressSettings` and `vpcConnectorEgressSettings`, a number or `"gcf_gen1"` for `cpu`. The last sentence of the message shows how to write it.
- Refused with "timeoutSeconds must be between 0 and 540 for background functions: got 900": The SDK caps `timeoutSeconds` per family: 7 for the blocking `identityBefore*` events, 3600 for HTTPS and callable, 1800 for scheduler and tasks, 540 for every other trigger. Lower the event's own option.
- Refused with "Document parameter {orderId} must be defined in parameters": A Firestore `document` or Realtime Database `ref` template and its `parameters` agree exactly, like an HTTP path: every `{param}` has an entry and every entry its placeholder.
- Refused with "Topic is required": The trigger needs the field that names what it listens to: the Pub/Sub `topic`, the `schedule` (a cron expression or an `every …` interval), the CloudEvent type, the collection or the ref, as the event type declares it.
- Refused with "documentType must be an object with a "content" media-type map": A trigger's payload type is declared through the media-type envelope, not as a bare ref: `{ "content": { "application/json": { "schema": { "$ref": "<modelsVersionId>.yaml#/Name" } } } }`.
- Refused with "An HTTP request handler must declare its method. Valid methods: GET, POST, PUT, PATCH, DELETE, OPTIONS": An `httpsOnRequest` answers exactly one method, named in `spec.method`: `GET`, `POST`, `PUT`, `PATCH`, `DELETE` or `OPTIONS`.
- Refused with ""bucket" must not be blank; omit it to match every bucket": Name the value the trigger listens to, or leave the field out to listen to every one.
- Refused with "messageType references type "#/Missing" which cannot be resolved": A type field names a model the graph holds (`#/Name`) or one of a dependency (`<versionId>.yaml#/Name`). Declare the model first, or name one that exists.
- Refused with "Filter column is required": `filter` is a list of `{column, op, value}` clauses over columns of `recordType`; `like` and `ilike` take a string pattern and `is` one of `null`, `true`, `false` or `"unknown"`.
- Refused with "Realtime timeout is not supported on Kotlin: supabase-kt exposes no join timeout": The setting or event field has no counterpart in the client SDK of that platform. Leave it out of a graph of that language.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.0.spec:
```yaml
type: authOnAuthStateChange
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.session, { "access_token": "", "refresh_token": "", "token_type":
    "", "user": { "id": "" } }).user.id, "items": [], "payload": event.event, "secret": "",
    "threshold": 0 }}
```

### transportEvent supabase-client/realtimeOnPostgresChanges
Fires on row changes in a table published to Realtime, filtered by schema, table, operation and an optional list of column clauses. INSERT delivers event.new, UPDATE event.new and event.old, DELETE event.old; event.old, and both rows under `*`, have every column optional.

#### Facts
Family: realtime; built by the agent thabit.
The handler input may read the event scope fields: event.eventType, event.schema, event.table, event.commit_timestamp, event.new, event.old, event.errors.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnPostgresChanges", required
- spec.type: required
- spec.channel: required
- spec.schema: required
- spec.event: required
- spec.handler: required
- spec.table: optional
- spec.filter: optional
- spec.recordType: optional

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnPostgresChanges (OnOrderRowChanged)
DSL:
```
name: OnOrderRowChanged
transport: supabase-client
spec:
  type: realtimeOnPostgresChanges
  channel: ${input.channel}
  schema: '"public"'
  table: '"orders"'
  event: INSERT
  filter:
    - column: status
      operator: eq
      value: '"open"'
    - column: id
      operator: like
      value: '"ord-%"'
  recordType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            required:
              - id
              - status
            properties:
              id:
                type: string
              status:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": event.new.id, "secret": "", "threshold": 0 }}'
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
    public struct OnOrderRowChangedRecord: Codable, Hashable, Sendable {

        public var id: String
        public var status: String

        public init(id: String, status: String) {
            self.id = id
            self.status = status
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case id
            case status
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(id, forKey: .id)
            try container.encode(status, forKey: .status)
        }
    }

    /// The zero value of OnOrderRowChangedRecord: every required field at the zero of its own
    /// type, every optional field absent.
    public static func OnOrderRowChangedRecordZero() -> OnOrderRowChangedRecord {
        return OnOrderRowChangedRecord(
            id: "",
            status: ""
        )
    }
...
        let channel_OnOrderRowChanged =
...
        let sub_OnOrderRowChanged = channel_OnOrderRowChanged.onPostgresChange(
            InsertAction.self,
            schema: "public",
            table: "orders",
            filter: .and([.eq("status", value: "open"), .like("id", value: "ord-%")])
        ) { x1 in
...
                    try Validators.check1(AnyJSON.object(x1.record).value, "$")
...
                        eventType: "INSERT",
                        schema: "public",
                        table: "orders",
                        commitTimestamp: x1.commitTimestamp.ISO8601Format(),
                        new: try Runtime.jsonDecoder()
                            .decode(
                                OnOrderRowChangedRecord.self,
                                from: Runtime.jsonEncoder().encode(x1.record)
                            ),
                        errors: [String]?.none
                    )
                    _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                        .callAsFunction(
                            input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Input(
                                userId: "",
                                items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                payload: event.new.id,
                                secret: "",
                                threshold: 0
                            )
                        )
                } catch {
                    Runtime.reportRejectedEvent("OnOrderRowChanged", error)
                }
            }
        }
        let OnOrderRowChanged: () -> Void = { sub_OnOrderRowChanged.cancel() }
        let sub_OnChatBroadcast = channel_OnOrderRowChanged.onBroadcast(event: "chat") { x1 in
            Task {
                do {
                    try Validators.check3(x1["payload"]?.value, "$")
                    let event = (
...
        let sub_OnPresenceSync = channel_OnOrderRowChanged.onPresenceChange { x1 in
...
        let sub_OnPresenceJoin = channel_OnOrderRowChanged.onPresenceChange { x1 in
...
        let sub_OnPresenceLeave = channel_OnOrderRowChanged.onPresenceChange { x1 in
...
        let sub_OnSystemMessage = channel_OnOrderRowChanged.onSystem { x1 in
...
        let sub_OnChannelStatus = channel_OnOrderRowChanged.onStatusChange { x1 in
...
        try await channel_OnOrderRowChanged.subscribeWithError()
...
                "OnOrderRowChanged": OnOrderRowChanged,
...
            if x1["id"] == nil {
...
                    path: path + "/id",
...
            if x1["status"] == nil {
...
                    path: path + "/status",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["id", "status"].contains(x2) {
                throw Runtime.validationError(
...
            if let x3 = x1["id"] {
                try check2(x3, path + "/id")
...
            if let x4 = x1["status"] {
                try check2(x4, path + "/status")
            }
...
            }
        }

        static func check3(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? [String: Any] else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            if x1["text"] == nil {
                throw Runtime.validationError(
                    path: path + "/text",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["text"].contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x3 = x1["text"] {
                try check2(x3, path + "/text")
```
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, reportRejectedEvent, validationError

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.1.spec:
```yaml
type: realtimeOnPostgresChanges
channel: ${input.channel}
schema: '"public"'
table: '"orders"'
event: INSERT
filter:
  - column: status
    operator: eq
    value: '"open"'
  - column: id
    operator: like
    value: '"ord-%"'
recordType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          required:
            - id
            - status
          properties:
            id:
              type: string
            status:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": event.new.id, "secret": "", "threshold": 0 }}'
```

### transportEvent supabase-client/realtimeOnBroadcast
Fires when a broadcast message with the configured event name arrives on the channel.

#### Facts
Family: realtime; built by the agent archytas.
The handler input may read the event scope fields: event.event, event.type, event.payload.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnBroadcast", required
- spec.type: required
- spec.channel: required
- spec.event: required
- spec.handler: required
- spec.payloadType: optional

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnBroadcast (OnChatBroadcast)
DSL:
```
name: OnChatBroadcast
transport: supabase-client
spec:
  type: realtimeOnBroadcast
  channel: ${input.channel}
  event: '"chat"'
  payloadType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            required:
              - text
            properties:
              text:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": event.payload.text, "secret": "", "threshold": 0 }}'
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
    public struct OnChatBroadcastPayload: Codable, Hashable, Sendable {

        public var text: String

        public init(text: String) {
            self.text = text
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case text
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(text, forKey: .text)
        }
    }

    /// The zero value of OnChatBroadcastPayload: every required field at the zero of its own
    /// type, every optional field absent.
    public static func OnChatBroadcastPayloadZero() -> OnChatBroadcastPayload {
        return OnChatBroadcastPayload(
            text: ""
        )
    }
...
        let sub_OnChatBroadcast = channel_OnOrderRowChanged.onBroadcast(event: "chat") { x1 in
            Task {
                do {
                    try Validators.check3(x1["payload"]?.value, "$")
                    let event = (
                        event: "chat",
                        type: "broadcast",
                        payload: try Runtime.jsonDecoder()
                            .decode(
                                OnChatBroadcastPayload.self,
                                from: Runtime.jsonEncoder().encode(x1["payload"])
                            )
                    )
                    _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                        .callAsFunction(
                            input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Input(
                                userId: "",
                                items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                payload: event.payload.text,
                                secret: "",
                                threshold: 0
                            )
                        )
                } catch {
                    Runtime.reportRejectedEvent("OnChatBroadcast", error)
                }
            }
        }
        let OnChatBroadcast: () -> Void = { sub_OnChatBroadcast.cancel() }
...
                "OnChatBroadcast": OnChatBroadcast,
...
            }
        }

        static func check3(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? [String: Any] else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            if x1["text"] == nil {
                throw Runtime.validationError(
                    path: path + "/text",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["text"].contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x3 = x1["text"] {
                try check2(x3, path + "/text")
```
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, reportRejectedEvent, validationError

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.2.spec:
```yaml
type: realtimeOnBroadcast
channel: ${input.channel}
event: '"chat"'
payloadType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          required:
            - text
          properties:
            text:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": event.payload.text, "secret": "", "threshold": 0 }}'
```

### transportEvent supabase-client/realtimeOnPresenceSync
Fires with the full presence state of the channel after every presence change.

#### Facts
Family: realtime; built by the agent archytas.
The handler input may read the event scope fields: event.state.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnPresenceSync", required
- spec.type: required
- spec.channel: required
- spec.handler: required
- spec.stateType: optional

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnPresenceSync (OnPresenceSync)
DSL:
```
name: OnPresenceSync
transport: supabase-client
spec:
  type: realtimeOnPresenceSync
  channel: ${input.channel}
  stateType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            required:
              - userId
            properties:
              userId:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold":
      list.len(object.keys(event.state)) }}
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
    public struct OnPresenceSyncState: Codable, Hashable, Sendable {
...
    /// The zero value of OnPresenceSyncState: every required field at the zero of its own type,
...
    public static func OnPresenceSyncStateZero() -> OnPresenceSyncState {
        return OnPresenceSyncState(
...
    public typealias OnPresenceJoinState = OnPresenceSyncState
...
    public typealias OnPresenceLeaveState = OnPresenceSyncState
...
        let presences_OnPresenceSync = SupabasePresences()
        let sub_OnPresenceSync = channel_OnOrderRowChanged.onPresenceChange { x1 in
            let x2 = presences_OnPresenceSync.follow(x1)
            Task {
                do {
                    let event = try x2.after.mapValues {
                        try $0.map {
                            try Runtime.jsonDecoder()
                                .decode(
                                    OnPresenceSyncState.self,
                                    from: Runtime.jsonEncoder().encode($0.state)
                                )
                        }
                    }
                    _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                        .callAsFunction(
                            input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Input(
                                userId: "",
                                items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                payload: "",
                                secret: "",
                                threshold: Int64(event.keys.sorted(by: Runtime.textPrecedes).count)
                            )
                        )
                } catch {
                    Runtime.reportRejectedEvent("OnPresenceSync", error)
                }
            }
        }
        let OnPresenceSync: () -> Void = { sub_OnPresenceSync.cancel() }
...
                "OnPresenceSync": OnPresenceSync,
```
Runtime helpers: jsonDecoder, jsonEncoder, reportRejectedEvent, textPrecedes

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.3.spec:
```yaml
type: realtimeOnPresenceSync
channel: ${input.channel}
stateType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          required:
            - userId
          properties:
            userId:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold":
    list.len(object.keys(event.state)) }}
```

### transportEvent supabase-client/realtimeOnPresenceJoin
Fires when presences join the channel under a key.

#### Facts
Family: realtime; built by the agent archytas.
The handler input may read the event scope fields: event.key, event.currentPresences, event.newPresences.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnPresenceJoin", required
- spec.type: required
- spec.channel: required
- spec.handler: required
- spec.stateType: optional

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnPresenceJoin (OnPresenceJoin)
DSL:
```
name: OnPresenceJoin
transport: supabase-client
spec:
  type: realtimeOnPresenceJoin
  channel: ${input.channel}
  stateType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            required:
              - userId
            properties:
              userId:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.key, "items": [], "payload": "", "secret": "", "threshold":
      list.len(event.newPresences) }}
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
    public typealias OnPresenceJoinState = OnPresenceSyncState
...
        let presences_OnPresenceJoin = SupabasePresences()
        let sub_OnPresenceJoin = channel_OnOrderRowChanged.onPresenceChange { x1 in
            let x4 = presences_OnPresenceJoin.follow(x1)
            for (x2, x3) in x1.joins {
                Task {
                    do {
                        let event = (
                            key: x2,
                            currentPresences: try (x4.before[x2] ?? [])
                                .map(\.state)
                                .map {
                                    try Runtime.jsonDecoder()
                                        .decode(
                                            OnPresenceJoinState.self,
                                            from: Runtime.jsonEncoder().encode($0)
                                        )
                                },
                            newPresences: try [x3.state]
                                .map {
                                    try Runtime.jsonDecoder()
                                        .decode(
                                            OnPresenceJoinState.self,
                                            from: Runtime.jsonEncoder().encode($0)
                                        )
                                }
                        )
                        _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                            .callAsFunction(
                                input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                                    .Input(
                                        userId: event.key,
                                        items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                        payload: "",
                                        secret: "",
                                        threshold: Int64(event.newPresences.count)
                                    )
                            )
                    } catch {
                        Runtime.reportRejectedEvent("OnPresenceJoin", error)
                    }
                }
            }
        }
        let OnPresenceJoin: () -> Void = { sub_OnPresenceJoin.cancel() }
...
                "OnPresenceJoin": OnPresenceJoin,
```
Runtime helpers: jsonDecoder, jsonEncoder, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.4.spec:
```yaml
type: realtimeOnPresenceJoin
channel: ${input.channel}
stateType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          required:
            - userId
          properties:
            userId:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.key, "items": [], "payload": "", "secret": "", "threshold":
    list.len(event.newPresences) }}
```

### transportEvent supabase-client/realtimeOnPresenceLeave
Fires when presences leave the channel under a key.

#### Facts
Family: realtime; built by the agent archytas.
The handler input may read the event scope fields: event.key, event.currentPresences, event.leftPresences.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnPresenceLeave", required
- spec.type: required
- spec.channel: required
- spec.handler: required
- spec.stateType: optional

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnPresenceLeave (OnPresenceLeave)
DSL:
```
name: OnPresenceLeave
transport: supabase-client
spec:
  type: realtimeOnPresenceLeave
  channel: ${input.channel}
  stateType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            required:
              - userId
            properties:
              userId:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.key, "items": [], "payload": "", "secret": "", "threshold":
      list.len(event.leftPresences) }}
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
    public typealias OnPresenceLeaveState = OnPresenceSyncState
...
        let presences_OnPresenceLeave = SupabasePresences()
        let sub_OnPresenceLeave = channel_OnOrderRowChanged.onPresenceChange { x1 in
            let x4 = presences_OnPresenceLeave.follow(x1)
            for (x2, x3) in x1.leaves {
                Task {
                    do {
                        let event = (
                            key: x2,
                            currentPresences: try (x4.after[x2] ?? [])
                                .map(\.state)
                                .map {
                                    try Runtime.jsonDecoder()
                                        .decode(
                                            OnPresenceLeaveState.self,
                                            from: Runtime.jsonEncoder().encode($0)
                                        )
                                },
                            leftPresences: try [x3.state]
                                .map {
                                    try Runtime.jsonDecoder()
                                        .decode(
                                            OnPresenceLeaveState.self,
                                            from: Runtime.jsonEncoder().encode($0)
                                        )
                                }
                        )
                        _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                            .callAsFunction(
                                input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                                    .Input(
                                        userId: event.key,
                                        items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                        payload: "",
                                        secret: "",
                                        threshold: Int64(event.leftPresences.count)
                                    )
                            )
                    } catch {
                        Runtime.reportRejectedEvent("OnPresenceLeave", error)
                    }
                }
            }
        }
        let OnPresenceLeave: () -> Void = { sub_OnPresenceLeave.cancel() }
...
                "OnPresenceLeave": OnPresenceLeave,
```
Runtime helpers: jsonDecoder, jsonEncoder, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.5.spec:
```yaml
type: realtimeOnPresenceLeave
channel: ${input.channel}
stateType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          required:
            - userId
          properties:
            userId:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.key, "items": [], "payload": "", "secret": "", "threshold":
    list.len(event.leftPresences) }}
```

### transportEvent supabase-client/realtimeOnSystem
Fires on channel-level system messages, such as the Realtime extension reporting on a postgres_changes subscription.

#### Facts
Family: realtime; built by the agent archytas.
The handler input may read the event scope fields: event.status, event.message, event.extension.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnSystem", required
- spec.type: required
- spec.channel: required
- spec.handler: required

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnSystem (OnSystemMessage)
DSL:
```
name: OnSystemMessage
transport: supabase-client
spec:
  type: realtimeOnSystem
  channel: ${input.channel}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": event.message, "secret": event.extension,
      "threshold": 0 }}
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
        let sub_OnSystemMessage = channel_OnOrderRowChanged.onSystem { x1 in
            Task {
                do {
                    let event = (
                        status: x1.payload["status"]?.stringValue ?? "",
                        message: x1.payload["message"]?.stringValue ?? "",
                        extension: x1.payload["extension"]?.stringValue ?? ""
                    )
                    _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                        .callAsFunction(
                            input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Input(
                                userId: "",
                                items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                payload: event.message,
                                secret: event.`extension`,
                                threshold: 0
                            )
                        )
                } catch {
                    Runtime.reportRejectedEvent("OnSystemMessage", error)
                }
            }
        }
        let OnSystemMessage: () -> Void = { sub_OnSystemMessage.cancel() }
...
                "OnSystemMessage": OnSystemMessage,
```
Runtime helpers: reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.6.spec:
```yaml
type: realtimeOnSystem
channel: ${input.channel}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": event.message, "secret": event.extension, "threshold":
    0 }}
```

### transportEvent supabase-client/realtimeOnChannelStatus
Fires when the channel subscription status changes (SUBSCRIBED, TIMED_OUT, CLOSED, CHANNEL_ERROR on web; SUBSCRIBED, CLOSED, SUBSCRIBING, UNSUBSCRIBING on Android and iOS).

#### Facts
Family: realtime; built by the agent archytas.
The handler input may read the event scope fields: event.status.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "realtimeOnChannelStatus", required
- spec.type: required
- spec.channel: required
- spec.handler: required

#### What it compiles into
##### transportEvent.supabase-client.realtimeOnChannelStatus (OnChannelStatus)
DSL:
```
name: OnChannelStatus
transport: supabase-client
spec:
  type: realtimeOnChannelStatus
  channel: ${input.channel}
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": event.status, "secret": "", "threshold": 0 }}'
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
        let sub_OnChannelStatus = channel_OnOrderRowChanged.onStatusChange { x1 in
            let x2: String
            switch x1 {
            case .subscribed:
                x2 = "SUBSCRIBED"
            case .unsubscribed:
                x2 = "CLOSED"
            default:
                x2 = String(describing: x1).uppercased()
            }
            Task {
                do {
                    let event = x2
                    _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                        .callAsFunction(
                            input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Input(
                                userId: "",
                                items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                payload: event,
                                secret: "",
                                threshold: 0
                            )
                        )
                } catch {
                    Runtime.reportRejectedEvent("OnChannelStatus", error)
                }
            }
        }
        let OnChannelStatus: () -> Void = { sub_OnChannelStatus.cancel() }
...
                "OnChannelStatus": OnChannelStatus,
```
Runtime helpers: reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.7.spec:
```yaml
type: realtimeOnChannelStatus
channel: ${input.channel}
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": event.status, "secret": "", "threshold": 0 }}'
```

### transportEvent supabase-client/storageOnUploadProgress
Fires as chunks of a resumable (TUS) Storage upload complete.

#### Facts
Family: storage; built by the agent menaechmus.
The handler input may read the event scope fields: event.bytesUploaded, event.totalBytes, event.state.
Languages: Kotlin.

#### Fields
- spec.type: "storageOnUploadProgress", required
- spec.type: required
- spec.upload: required
- spec.handler: required
- spec.chunkSize: optional

#### What it compiles into
##### transportEvent.supabase-client.storageOnUploadProgress (OnUploadProgress)
DSL:
```
name: OnUploadProgress
transport: supabase-client
spec:
  type: storageOnUploadProgress
  upload: ${input.upload}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": event.state, "secret": "", "threshold":
      event.bytesUploaded }}
```
Not emitted in Swift: Frontend graph "DslTransportSupabaseClientIos" failed publish validation: Graph validation errors: SupabaseClientEvents.paths.OnUploadProgress: Event type "storageOnUploadProgress" is not supported for Swift frontends, SupabaseClientEvents.paths.OnUploadProgress: Event 'upload' must resolve to a resumable-upload envelope { kind, value }: Property 'upload' does not exist on type object

#### Whether the graph in hand supports it
The graph in hand: frontend, ios, Swift, native.
- Transport supabase-client: 9 of 10 event types are emitted in Swift; absent in Swift: storageOnUploadProgress.

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.8.spec:
```yaml
type: storageOnUploadProgress
upload: ${input.upload}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": event.state, "secret": "", "threshold":
    event.bytesUploaded }}
```

### transportEvent supabase-client/functionsOnServerSentEvent
Fires for every server-sent event of a streamed Edge Function response opened with supabase.functions.invokeStream.

#### Facts
Family: functions; built by the agent menaechmus.
The handler input may read the event scope fields: event.event, event.data, event.id.
Languages: Kotlin, Swift.

#### Fields
- spec.type: "functionsOnServerSentEvent", required
- spec.type: required
- spec.stream: required
- spec.handler: required

#### What it compiles into
##### transportEvent.supabase-client.functionsOnServerSentEvent (OnStreamFrame)
DSL:
```
name: OnStreamFrame
transport: supabase-client
spec:
  type: functionsOnServerSentEvent
  stream: ${input.stream}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.id, "items": [], "payload": event.data, "secret": event.event,
      "threshold": 0 }}
```
Swift:
```
--- Sources/Frontend/DslTransportSupabaseClientIosFrontend/SupabaseClientEvents.swift
        let stream_OnStreamFrame = try Runtime.requireHandle(
            input.stream.value,
            AsyncThrowingStream<Data, any Error>.self,
            "stream"
        )
        let task_OnStreamFrame = Task {
            var x2 = SupabaseServerSentEvents()
            do {
                for try await x1 in stream_OnStreamFrame {
                    for event in x2.append(x1) {
                        do {
                            _ = try await DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                                .callAsFunction(
                                    input: DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase
                                        .Input(
                                            userId: event.id,
                                            items: [DslTransportSupabaseClientIosFrontend::DslSyntaxShowcase.Schemas.Schema1](),
                                            payload: event.data,
                                            secret: event.event,
                                            threshold: 0
                                        )
                                )
                        } catch {
                            Runtime.reportRejectedEvent("OnStreamFrame", error)
                        }
                    }
                }
            } catch {
                Runtime.reportRejectedEvent("OnStreamFrame", error)
            }
        }
        let OnStreamFrame: () -> Void = { task_OnStreamFrame.cancel() }
...
                "OnStreamFrame": OnStreamFrame,
--- Sources/Runtime/Supabase.swift
import Functions
...
    }
}

// Reads server-sent events out of bytes that arrive in chunks of any size.
// An event ends at its blank line, so what follows the last one waits for
// the next chunk.
public struct SupabaseServerSentEvents {
    private var pending = Data()
    private var fields: [String: String] = [:]

    public init() {}

    // The events the chunk completes.
    public mutating func append(
        _ chunk: Data
    ) -> [(event: String, data: String, id: String)] {
        pending.append(chunk)
        var lines = pending.split(separator: 0x0A, omittingEmptySubsequences: false)
        pending = Data(lines.removeLast())
        var events: [(event: String, data: String, id: String)] = []
        for line in lines {
            let bytes = line.last == 0x0D ? line.dropLast() : line
            let text = String(decoding: bytes, as: UTF8.self)
            if !text.isEmpty {
                read(text)
            } else if !fields.isEmpty {
                events.append((
                    event: fields["event"] ?? "",
                    data: fields["data"] ?? "",
                    id: fields["id"] ?? ""
                ))
                fields = [:]
            }
        }
        return events
    }

    // A line that opens with a colon is a comment, and `data` may span lines.
    private mutating func read(_ line: String) {
        let parts = line.split(
            separator: ":", maxSplits: 1, omittingEmptySubsequences: false
        )
        let name = String(parts[0])
        if name.isEmpty {
            return
        }
        var value = parts.count == 2 ? String(parts[1]) : ""
        if value.hasPrefix(" ") {
            value.removeFirst()
        }
        if name == "data", let earlier = fields[name] {
            value = earlier + "\n" + value
        }
        fields[name] = value
```
Imports: import Functions
Runtime helpers: reportRejectedEvent, requireHandle

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-client/authOnAuthStateChange" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-client-android.yaml at paths.9.spec:
```yaml
type: functionsOnServerSentEvent
stream: ${input.stream}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.id, "items": [], "payload": event.data, "secret": event.event, "threshold":
    0 }}
```
