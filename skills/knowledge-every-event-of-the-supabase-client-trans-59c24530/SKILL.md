---
name: knowledge-every-event-of-the-supabase-client-trans-59c24530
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
Kotlin:
```
--- build.gradle
  implementation("io.github.jan-tennert.supabase:auth-kt:<version>")
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabase
...
import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseSession
...
import io.github.jan.supabase.auth.auth
import io.github.jan.supabase.auth.status.SessionSource
import io.github.jan.supabase.auth.status.SessionStatus
...
import kotlinx.serialization.Contextual
...
     * @param accessToken
     * @param refreshToken
     * @param expiresIn
     * @param expiresAt
     * @param tokenType
     * @param providerToken
     * @param providerRefreshToken
     * @param user
     */
    @Serializable

    data class OnAuthStateChangeSession (

        @SerialName(value = "access_token")
        val accessToken: kotlin.String,

        @SerialName(value = "refresh_token")
        val refreshToken: kotlin.String,

        @SerialName(value = "expires_in")
        val expiresIn: kotlin.Long? = null,

        @SerialName(value = "expires_at")
        val expiresAt: kotlin.Long? = null,

        @SerialName(value = "token_type")
        val tokenType: kotlin.String,

        @SerialName(value = "provider_token")
        val providerToken: kotlin.String? = null,

        @SerialName(value = "provider_refresh_token")
        val providerRefreshToken: kotlin.String? = null,

        @SerialName(value = "user")
        val user: OnAuthStateChangeSessionUser

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnAuthStateChangeSession =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnAuthStateChangeSession: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnAuthStateChangeSession(): OnAuthStateChangeSession =
        OnAuthStateChangeSession(
        accessToken = "",
        refreshToken = "",
        tokenType = "",
        user = zeroOnAuthStateChangeSessionUser(),
    )

    /**
     * 
     *
...
     * @param userId
     * @param identityId
     * @param provider
     * @param identityData
     * @param createdAt
     * @param lastSignInAt
     * @param updatedAt
     */
    @Serializable

    data class OnAuthStateChangeSessionUserIdentities (

        @SerialName(value = "id")
        val id: kotlin.String,

        @Contextual @SerialName(value = "user_id")
        val userId: java.util.UUID,

        @Contextual @SerialName(value = "identity_id")
        val identityId: java.util.UUID,

        @SerialName(value = "provider")
        val provider: kotlin.String,

        @SerialName(value = "identity_data")
        val identityData: kotlin.collections.Map<kotlin.String, @Contextual kotlin.Any?>? = null,

        @SerialName(value = "created_at")
        val createdAt: kotlin.String? = null,

        @SerialName(value = "last_sign_in_at")
        val lastSignInAt: kotlin.String? = null,

        @SerialName(value = "updated_at")
        val updatedAt: kotlin.String? = null

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnAuthStateChangeSessionUserIdentities =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnAuthStateChangeSessionUserIdentities: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnAuthStateChangeSessionUserIdentities():
        OnAuthStateChangeSessionUserIdentities =
            OnAuthStateChangeSessionUserIdentities(
        id = "",
        userId = java.util.UUID(0L, 0L),
        identityId = java.util.UUID(0L, 0L),
        provider = "",
    )

    /**
     * 
     *
     * @param id
     * @param friendlyName
     * @param factorType
...
     * @param phone
     * @param createdAt
     * @param updatedAt
     * @param lastChallengedAt
...
    data class OnAuthStateChangeSessionUserFactors (

        @SerialName(value = "id")
        val id: kotlin.String,

        @SerialName(value = "friendly_name")
        val friendlyName: kotlin.String? = null,

        @SerialName(value = "factor_type")
        val factorType: kotlin.String,

        @SerialName(value = "status")
        val status: kotlin.String,

        @SerialName(value = "phone")
        val phone: kotlin.String? = null,

        @SerialName(value = "created_at")
        val createdAt: kotlin.String? = null,

        @SerialName(value = "updated_at")
        val updatedAt: kotlin.String? = null,

        @SerialName(value = "last_challenged_at")
        val lastChallengedAt: kotlin.String? = null

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnAuthStateChangeSessionUserFactors =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnAuthStateChangeSessionUserFactors: every required field at the zero
     * of its
     * own type, every optional field absent.
     */
    internal fun zeroOnAuthStateChangeSessionUserFactors(): OnAuthStateChangeSessionUserFactors =
        OnAuthStateChangeSessionUserFactors(
        id = "",
        factorType = "",
        status = "",
    )

    /**
     * 
     *
     * @param id
     * @param aud
     * @param role
     * @param email
     * @param phone
     * @param emailConfirmedAt
     * @param phoneConfirmedAt
     * @param confirmedAt
     * @param confirmationSentAt
     * @param recoverySentAt
     * @param emailChangeSentAt
     * @param lastSignInAt
     * @param createdAt
     * @param updatedAt
     * @param appMetadata
     * @param userMetadata
     * @param identities
     * @param factors
     * @param isAnonymous
     * @param isSsoUser
     * @param newEmail
     * @param newPhone
     * @param invitedAt
     * @param actionLink
     * @param bannedUntil
     * @param deletedAt
     */
    @Serializable

    data class OnAuthStateChangeSessionUser (

        @Contextual @SerialName(value = "id")
        val id: java.util.UUID,

        @SerialName(value = "aud")
        val aud: kotlin.String? = null,

        @SerialName(value = "role")
        val role: kotlin.String? = null,

        @SerialName(value = "email")
        val email: kotlin.String? = null,

        @SerialName(value = "phone")
        val phone: kotlin.String? = null,

        @SerialName(value = "email_confirmed_at")
        val emailConfirmedAt: kotlin.String? = null,

        @SerialName(value = "phone_confirmed_at")
        val phoneConfirmedAt: kotlin.String? = null,

        @SerialName(value = "confirmed_at")
        val confirmedAt: kotlin.String? = null,

        @SerialName(value = "confirmation_sent_at")
        val confirmationSentAt: kotlin.String? = null,

        @SerialName(value = "recovery_sent_at")
        val recoverySentAt: kotlin.String? = null,

        @SerialName(value = "email_change_sent_at")
        val emailChangeSentAt: kotlin.String? = null,

        @SerialName(value = "last_sign_in_at")
        val lastSignInAt: kotlin.String? = null,

        @SerialName(value = "created_at")
        val createdAt: kotlin.String? = null,

        @SerialName(value = "updated_at")
        val updatedAt: kotlin.String? = null,

        @SerialName(value = "app_metadata")
        val appMetadata: kotlin.collections.Map<kotlin.String, @Contextual kotlin.Any?>? = null,

        @SerialName(value = "user_metadata")
        val userMetadata: kotlin.collections.Map<kotlin.String, @Contextual kotlin.Any?>? = null,

        @SerialName(value = "identities")
        val identities: kotlin.collections.List<OnAuthStateChangeSessionUserIdentities>? = null,

        @SerialName(value = "factors")
        val factors: kotlin.collections.List<OnAuthStateChangeSessionUserFactors>? = null,

        @SerialName(value = "is_anonymous")
        val isAnonymous: kotlin.Boolean? = null,

        @SerialName(value = "is_sso_user")
        val isSsoUser: kotlin.Boolean? = null,

        @SerialName(value = "new_email")
        val newEmail: kotlin.String? = null,

        @SerialName(value = "new_phone")
        val newPhone: kotlin.String? = null,

        @SerialName(value = "invited_at")
        val invitedAt: kotlin.String? = null,

        @SerialName(value = "action_link")
        val actionLink: kotlin.String? = null,

        @SerialName(value = "banned_until")
        val bannedUntil: kotlin.String? = null,

        @SerialName(value = "deleted_at")
        val deletedAt: kotlin.String? = null

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnAuthStateChangeSessionUser =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnAuthStateChangeSessionUser: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnAuthStateChangeSessionUser(): OnAuthStateChangeSessionUser =
        OnAuthStateChangeSessionUser(
        id = java.util.UUID(0L, 0L),
    )

    /**
     * 
     *
     * @param id
     * @param status
     */
    @Serializable
...
        val job_OnAuthStateChange = supabase.client(config).auth.sessionStatus
            .onEach { x1 ->
                if (x1 is SessionStatus.Initializing || x1 is SessionStatus.RefreshFailure) {
                    return@onEach
                }
                try {
                    val event = object {
                        val event = object {
                            val value = when (x1) {
                                is SessionStatus.Authenticated ->
                                    when (x1.source) {
                                        is SessionSource.Refresh -> "TOKEN_REFRESHED"
                                        is SessionSource.UserChanged -> "USER_UPDATED"
                                        is SessionSource.UserIdentitiesChanged -> "USER_UPDATED"
                                        is SessionSource.Storage -> "INITIAL_SESSION"
                                        is SessionSource.Unknown -> "INITIAL_SESSION"
                                        else -> "SIGNED_IN"
                                    }
                                is SessionStatus.NotAuthenticated ->
                                    if (x1.isSignOut) "SIGNED_OUT" else "INITIAL_SESSION"
                                else -> "INITIAL_SESSION"
                            }
                        }
                        val session = (x1 as? SessionStatus.Authenticated)?.let {
                            supabaseDecode<OnAuthStateChangeSession>(supabaseSession(it.session))
                        }
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = (event.session ?: OnAuthStateChangeSession(
                                accessToken = "",
                                refreshToken = "",
                                tokenType = "",
                                user = OnAuthStateChangeSessionUser(id = java.util.UUID(0L, 0L)),
                            )).user.id.toString(),
                            items = emptyList(),
                            payload = event.event.value,
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnAuthStateChange", e)
                }
            }
            .launchIn(supabaseScope)
        val OnAuthStateChange: () -> Unit = { job_OnAuthStateChange.cancel() }
...
                "OnAuthStateChange" to OnAuthStateChange,
--- src/main/kotlin/runtime/Supabase.kt
import io.github.jan.supabase.auth.Auth
import io.github.jan.supabase.auth.FlowType
import io.github.jan.supabase.auth.user.UserSession
...
import kotlinx.serialization.json.buildJsonObject
...
import kotlinx.serialization.json.put
...
        install(Auth) {
            settings?.auth?.flowType?.let {
                flowType = if (it == "implicit") FlowType.IMPLICIT else FlowType.PKCE
            }
            settings?.auth?.autoRefreshToken?.let { alwaysAutoRefresh = it }
            settings?.auth?.persistSession?.let {
                autoLoadFromStorage = it
                autoSaveToStorage = it
            }
        }
...
// supabase-kt names the GoTrue wire fields on everything a session
// carries but the expiry instant, which it holds as an `Instant` under a
// camelCase key. The declared session shape is the wire form, so the
// crossing renders it.
fun supabaseSession(session: UserSession): JsonObject =
    buildJsonObject {
        put("access_token", JsonPrimitive(session.accessToken))
        put("refresh_token", JsonPrimitive(session.refreshToken))
        put("expires_in", JsonPrimitive(session.expiresIn))
        put("expires_at", JsonPrimitive(session.expiresAt.epochSeconds))
        put("token_type", JsonPrimitive(session.tokenType))
        session.providerToken?.let { put("provider_token", JsonPrimitive(it)) }
        session.providerRefreshToken?.let {
            put("provider_refresh_token", JsonPrimitive(it))
        }
        put("user", supabaseEncode(supabaseRequired(session.user, "session.user")))
    }
```
Imports: import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabase; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseSession; import io.github.jan.supabase.auth.auth; import io.github.jan.supabase.auth.status.SessionSource; import io.github.jan.supabase.auth.status.SessionStatus; import kotlinx.serialization.Contextual; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseDecode; import kotlinx.coroutines.flow.onEach; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import io.github.jan.supabase.auth.Auth; import io.github.jan.supabase.auth.FlowType; import io.github.jan.supabase.auth.user.UserSession; import kotlinx.serialization.json.buildJsonObject; import kotlinx.serialization.json.put; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive
Runtime helpers: reportRejectedEvent, supabase, supabaseSession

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
import io.github.jan.supabase.realtime.PostgresAction
...
import io.github.jan.supabase.realtime.postgresChangeFlow
...
     * @param id
     * @param status
     */
    @Serializable

    data class OnOrderRowChangedRecord (

        @SerialName(value = "id")
        val id: kotlin.String,

        @SerialName(value = "status")
        val status: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnOrderRowChangedRecord =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnOrderRowChangedRecord: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnOrderRowChangedRecord(): OnOrderRowChangedRecord = OnOrderRowChangedRecord(
        id = "",
        status = "",
    )

    /**
     * 
     *
...
        fun <T> validate3(raw: T, path: String): T {
            check3(checkedElementOf(raw), path)
            return raw
        }
...
            if (!value.containsKey("id")) {
                fail("$path/id", "required", "absent")
...
            if (!value.containsKey("status")) {
                fail("$path/status", "required", "absent")
            }
            value["id"]?.let { check2(it, "$path/id") }
            value["status"]?.let { check2(it, "$path/status") }
...
                if (key !in setOf("id", "status")) {
...
        fun check3(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("text")) {
                fail("$path/text", "required", "absent")
            }
            value["text"]?.let { check2(it, "$path/text") }
            for (key in value.keys) {
                if (key !in setOf("text")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }
...
        val channel_OnOrderRowChanged =
...
        val job_OnOrderRowChanged =
            channel_OnOrderRowChanged.postgresChangeFlow<PostgresAction.Insert>("public") {
            table = "orders"
            filter {
                eq("status", "open")
                like("id", "ord-%")
            }
        }
...
                        val eventType = object {
                            val value = "INSERT"
                        }
                        val schema = "public"
                        val table = "orders"
                        val commitTimestamp = x1.commitTimestamp.toString()
                        val new = supabaseDecode<OnOrderRowChangedRecord>(
                            Validators.validate1(x1.record, "#"),
                        )
                        val errors = null as List<String>?
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = event.new.id,
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnOrderRowChanged", e)
                }
            }
            .launchIn(supabaseScope)
        val OnOrderRowChanged: () -> Unit = { job_OnOrderRowChanged.cancel() }
        val job_OnChatBroadcast = channel_OnOrderRowChanged.broadcastFlow<JsonObject>("chat")
            .onEach { x1 ->
                try {
                    val event = object {
...
                            supabaseDecode<OnChatBroadcastPayload>(Validators.validate3(x1, "#"))
...
        val job_OnPresenceSync = channel_OnOrderRowChanged.presenceChangeFlow()
...
        val job_OnPresenceJoin = channel_OnOrderRowChanged.presenceChangeFlow()
...
        val job_OnPresenceLeave = channel_OnOrderRowChanged.presenceChangeFlow()
...
        val job_OnSystemMessage = channel_OnOrderRowChanged.systemFlow()
...
        val job_OnChannelStatus = channel_OnOrderRowChanged.status
...
        supabaseScope.launch { channel_OnOrderRowChanged.subscribe() }
...
                "OnOrderRowChanged" to OnOrderRowChanged,
```
Imports: import io.github.jan.supabase.realtime.PostgresAction; import io.github.jan.supabase.realtime.postgresChangeFlow; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseDecode; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
Runtime helpers: reportRejectedEvent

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
import io.github.jan.supabase.realtime.broadcastFlow
...
     * @param text
     */
    @Serializable

    data class OnChatBroadcastPayload (

        @SerialName(value = "text")
        val text: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnChatBroadcastPayload =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnChatBroadcastPayload: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnChatBroadcastPayload(): OnChatBroadcastPayload = OnChatBroadcastPayload(
        text = "",
    )

    /**
     * 
     *
...
        fun <T> validate3(raw: T, path: String): T {
            check3(checkedElementOf(raw), path)
            return raw
        }
...
        fun check3(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("text")) {
                fail("$path/text", "required", "absent")
            }
            value["text"]?.let { check2(it, "$path/text") }
            for (key in value.keys) {
                if (key !in setOf("text")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }
...
        val job_OnChatBroadcast = channel_OnOrderRowChanged.broadcastFlow<JsonObject>("chat")
            .onEach { x1 ->
                try {
                    val event = object {
                        val event = "chat"
                        val type = "broadcast"
                        val payload =
                            supabaseDecode<OnChatBroadcastPayload>(Validators.validate3(x1, "#"))
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = event.payload.text,
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnChatBroadcast", e)
                }
            }
            .launchIn(supabaseScope)
        val OnChatBroadcast: () -> Unit = { job_OnChatBroadcast.cancel() }
...
                "OnChatBroadcast" to OnChatBroadcast,
```
Imports: import io.github.jan.supabase.realtime.broadcastFlow; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseDecode; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
Runtime helpers: reportRejectedEvent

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.textOrder
...
    data class OnPresenceSyncState (

        @SerialName(value = "userId")
        val userId: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnPresenceSyncState =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnPresenceSyncState: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnPresenceSyncState(): OnPresenceSyncState = OnPresenceSyncState(userId = "")

    /**
     * 
     *
     * @param userId
     */
    @Serializable
...
        var presences_OnPresenceSync: Map<String, Presence> = emptyMap()
        val job_OnPresenceSync = channel_OnOrderRowChanged.presenceChangeFlow()
            .onEach { x1 ->
                presences_OnPresenceSync = presences_OnPresenceSync - x1.leaves.keys + x1.joins
                try {
                    val event = object {
                        val state = presences_OnPresenceSync.mapValues {
                            listOf(supabaseDecode<OnPresenceSyncState>(it.value.state))
                        }
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = "",
                            secret = "",
                            threshold =
                                event.state.keys.sortedWith(Runtime.textOrder()).size.toLong(),
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnPresenceSync", e)
                }
            }
            .launchIn(supabaseScope)
        val OnPresenceSync: () -> Unit = { job_OnPresenceSync.cancel() }
...
                "OnPresenceSync" to OnPresenceSync,
```
Imports: import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.textOrder; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseDecode; import io.github.jan.supabase.realtime.Presence; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
Runtime helpers: reportRejectedEvent, textOrder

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
    data class OnPresenceJoinState (

        @SerialName(value = "userId")
        val userId: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnPresenceJoinState =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnPresenceJoinState: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnPresenceJoinState(): OnPresenceJoinState = OnPresenceJoinState(userId = "")

    /**
     * 
     *
     * @param userId
     */
    @Serializable
...
        var presences_OnPresenceJoin: Map<String, Presence> = emptyMap()
        val job_OnPresenceJoin = channel_OnOrderRowChanged.presenceChangeFlow()
            .onEach { x1 ->
                val x4 = presences_OnPresenceJoin
                presences_OnPresenceJoin = presences_OnPresenceJoin - x1.leaves.keys + x1.joins
                for ((x2, x3) in x1.joins) {
                    try {
                        val event = object {
                            val key = x2
                            val currentPresences = listOfNotNull(
                                x4[x2],
                            ).map { supabaseDecode<OnPresenceJoinState>(it.state) }
                            val newPresences = listOf(supabaseDecode<OnPresenceJoinState>(x3.state))
                        }
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = event.key,
                                items = emptyList(),
                                payload = "",
                                secret = "",
                                threshold = event.newPresences.size.toLong(),
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnPresenceJoin", e)
                    }
                }
            }
            .launchIn(supabaseScope)
        val OnPresenceJoin: () -> Unit = { job_OnPresenceJoin.cancel() }
...
                "OnPresenceJoin" to OnPresenceJoin,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseDecode; import io.github.jan.supabase.realtime.Presence; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
Runtime helpers: reportRejectedEvent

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
    /**
     * 
     *
     * @param userId
     */
    @Serializable
...
    data class OnPresenceLeaveState (

        @SerialName(value = "userId")
        val userId: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): OnPresenceLeaveState =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of OnPresenceLeaveState: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOnPresenceLeaveState(): OnPresenceLeaveState =
        OnPresenceLeaveState(userId = "")
...
        var presences_OnPresenceLeave: Map<String, Presence> = emptyMap()
        val job_OnPresenceLeave = channel_OnOrderRowChanged.presenceChangeFlow()
            .onEach { x1 ->
                presences_OnPresenceLeave = presences_OnPresenceLeave - x1.leaves.keys + x1.joins
                for ((x2, x3) in x1.leaves) {
                    try {
                        val event = object {
                            val key = x2
                            val currentPresences = listOfNotNull(
                                presences_OnPresenceLeave[x2],
                            ).map { supabaseDecode<OnPresenceLeaveState>(it.state) }
                            val leftPresences =
                                listOf(supabaseDecode<OnPresenceLeaveState>(x3.state))
                        }
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = event.key,
                                items = emptyList(),
                                payload = "",
                                secret = "",
                                threshold = event.leftPresences.size.toLong(),
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnPresenceLeave", e)
                    }
                }
            }
            .launchIn(supabaseScope)
        val OnPresenceLeave: () -> Unit = { job_OnPresenceLeave.cancel() }
...
                "OnPresenceLeave" to OnPresenceLeave,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dsltransportsupabaseclientandroidfrontend.runtime.supabaseDecode; import io.github.jan.supabase.realtime.Presence; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
Runtime helpers: reportRejectedEvent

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
        val job_OnSystemMessage = channel_OnOrderRowChanged.systemFlow()
            .onEach { x1 ->
                try {
                    val event = object {
                        val status = x1.status
                        val message = x1.message
                        val extension = x1.extension
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = event.message,
                            secret = event.extension,
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnSystemMessage", e)
                }
            }
            .launchIn(supabaseScope)
        val OnSystemMessage: () -> Unit = { job_OnSystemMessage.cancel() }
...
                "OnSystemMessage" to OnSystemMessage,
```
Imports: import com.github.primegraph.core.runtime.Runtime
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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
        val job_OnChannelStatus = channel_OnOrderRowChanged.status
            .onEach { x1 ->
                try {
                    val event = object {
                        val status = object {
                            val value = when (x1) {
                                RealtimeChannel.Status.SUBSCRIBED -> "SUBSCRIBED"
                                RealtimeChannel.Status.UNSUBSCRIBED -> "CLOSED"
                                else -> x1.name
                            }
                        }
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = event.status.value,
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnChannelStatus", e)
                }
            }
            .launchIn(supabaseScope)
        val OnChannelStatus: () -> Unit = { job_OnChannelStatus.cancel() }
...
                "OnChannelStatus" to OnChannelStatus,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import io.github.jan.supabase.realtime.RealtimeChannel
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
Kotlin:
```
--- build.gradle
  implementation("io.github.jan-tennert.supabase:storage-kt:<version>")
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
import io.github.jan.supabase.storage.UploadStatus
import io.github.jan.supabase.storage.resumable.ResumableUpload
...
        val upload_OnUploadProgress =
            Runtime.requireHandle<ResumableUpload>(input.upload["value"], "upload")
        val job_OnUploadProgress = upload_OnUploadProgress.stateFlow
            .onEach { x1 ->
                try {
                    val event = object {
                        val bytesUploaded =
                            (x1.status as? UploadStatus.Progress)?.totalBytesSend ?: 0L
                        val totalBytes = (x1.status as? UploadStatus.Progress)?.contentLength ?: 0L
                        val state = when {
                            x1.isDone -> "done"
                            x1.paused -> "paused"
                            else -> "uploading"
                        }
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = event.state,
                            secret = "",
                            threshold = event.bytesUploaded,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnUploadProgress", e)
                }
            }
            .launchIn(supabaseScope)
        val OnUploadProgress: () -> Unit = { job_OnUploadProgress.cancel() }
...
                "OnUploadProgress" to OnUploadProgress,
--- src/main/kotlin/runtime/Supabase.kt
import io.github.jan.supabase.storage.Storage
...
        install(Storage)
```
Imports: import io.github.jan.supabase.storage.UploadStatus; import io.github.jan.supabase.storage.resumable.ResumableUpload; import com.github.primegraph.core.runtime.Runtime; import io.github.jan.supabase.storage.Storage
Runtime helpers: reportRejectedEvent, requireHandle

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
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportSupabaseClientAndroidFrontend/SupabaseClientEvents.kt
import io.github.jan.supabase.functions.FunctionServerSentEvent
...
import kotlinx.coroutines.flow.Flow
...
        val stream_OnStreamFrame =
            Runtime.requireHandle<Flow<FunctionServerSentEvent>>(input.stream.value, "stream")
        val job_OnStreamFrame = stream_OnStreamFrame
            .onEach { x1 ->
                try {
                    val event = object {
                        val event = x1.event ?: ""
                        val data = x1.data ?: ""
                        val id = x1.id ?: ""
                    }
                    DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportSupabaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = event.id,
                            items = emptyList(),
                            payload = event.`data`,
                            secret = event.event,
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnStreamFrame", e)
                }
            }
            .launchIn(supabaseScope)
        val OnStreamFrame: () -> Unit = { job_OnStreamFrame.cancel() }
...
                "OnStreamFrame" to OnStreamFrame,
--- src/main/kotlin/runtime/Supabase.kt
import io.github.jan.supabase.functions.Functions
...
        install(Functions)
```
Imports: import io.github.jan.supabase.functions.FunctionServerSentEvent; import kotlinx.coroutines.flow.Flow; import com.github.primegraph.core.runtime.Runtime; import io.github.jan.supabase.functions.Functions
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
