---
name: knowledge-every-event-of-the-firebase-client-trans-c1716a02
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every event of the firebase-client transport

### transportEvent firebase-client/authOnAuthStateChanged
Fires whenever the signed-in Firebase Auth user changes (sign-in, sign-out, account switch).

#### Facts
Family: auth; built by the agent buzjani.
The handler input may read the event scope fields: event.user.uid, event.user.email, event.user.displayName, event.user.photoURL, event.user.emailVerified, event.user.isAnonymous, event.user.phoneNumber, event.user.providerId, event.user.tenantId, event.user.metadata, event.user.providerData.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "authOnAuthStateChanged", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.authOnAuthStateChanged (OnUserLogin)
DSL:
```
name: OnUserLogin
transport: firebase-client
spec:
  type: authOnAuthStateChanged
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.user.uid, ""), "items": [], "payload": default(event.user.email,
      ""), "secret": "", "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnUserLogin = FirebaseAuth.AuthStateListener { auth ->
            val event = object { val user = auth.currentUser?.let { firebase.AuthEventUser(it) } }
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = (event.user?.uid ?: ""),
                            items = emptyList(),
                            payload = (event.user?.email ?: ""),
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnUserLogin", e)
                }
            }
        }
        firebase.auth(config).addAuthStateListener(listener_OnUserLogin)
        val OnUserLogin: () -> Unit = {
            firebase.auth(config).removeAuthStateListener(listener_OnUserLogin)
        }
...
                "OnUserLogin" to OnUserLogin,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.auth.FirebaseAuth; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent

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
- Refused with "persistence is only supported for TypeScript (web) frontends, not Swift": A web-only setting on an android or ios graph. Remove it: the mobile SDKs have no such knob.
- Refused with "Path parameter "{userId}" not declared in parameters array": A literal Firestore or Realtime Database path agrees with its `parameters` in both directions; a `${…}` expression path is checked as an expression instead.
- Refused with "Where clause field is required": `where` and `orderBy` are arrays of clause objects; a `where` needs its field and value, an `orderBy` its field, and a Realtime Database query sorts by exactly one key.
- Refused with "orderByKey must be a literal true or false": The order of a Realtime Database query is part of the query: write the flag as `true`, or leave it out.
- Refused with "Property "count" of messageDataType must be a string: the SDK delivers every value as text": Message data and custom metadata hold text alone. Declare the member as a string and convert it in the handler block.
- Refused with "App Check instance is required": The SDK handle is the envelope a provider call produced (`firebase.appCheck.initializeAppCheck`, an upload call). Take it from the scope that holds that result; never construct one.
- Refused with ""bucket" must not be blank; omit it to match every bucket": Name the value the trigger listens to, or leave the field out to listen to every one.
- Refused with "messageType references type "#/Missing" which cannot be resolved": A type field names a model the graph holds (`#/Name`) or one of a dependency (`<versionId>.yaml#/Name`). Declare the model first, or name one that exists.
- Refused with "Listen source must be the literal "default" or "cache"": Listener options are literals: `source` is `default` or `cache`, `onlyOnce` is `true` or `false`; an option the platform SDK lacks is left out on that platform.

##### 3.1 authOnAuthStateChanged
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/frontend/android-shop-logic.yaml at AuthListener.paths.0.spec:
```yaml
type: authOnAuthStateChanged
handler:
  call: '#/HandleAuth'
  input: '${{ "userId": default(event.user.uid, "") }}'
  callbacks:
    userChanged: onUserChanged
```

### transportEvent firebase-client/authOnIdTokenChanged
Fires whenever the current user changes or the ID token is refreshed (covers sign-in/out plus token rotations).

#### Facts
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

#### Fields
- spec.type: "authOnIdTokenChanged", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.authOnIdTokenChanged (OnTokenRefresh)
DSL:
```
name: OnTokenRefresh
transport: firebase-client
spec:
  type: authOnIdTokenChanged
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.user.uid, ""), "items": [], "payload": "", "secret": "",
      "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnTokenRefresh = FirebaseAuth.IdTokenListener { auth ->
            val event = object { val user = auth.currentUser?.let { firebase.AuthEventUser(it) } }
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = (event.user?.uid ?: ""),
                            items = emptyList(),
                            payload = "",
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnTokenRefresh", e)
                }
            }
        }
        firebase.auth(config).addIdTokenListener(listener_OnTokenRefresh)
        val OnTokenRefresh: () -> Unit = {
            firebase.auth(config).removeIdTokenListener(listener_OnTokenRefresh)
        }
...
                "OnTokenRefresh" to OnTokenRefresh,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.auth.FirebaseAuth; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.2 authOnIdTokenChanged

Fires whenever the user's ID token is refreshed (in addition to the cases above).
Scope is identical to `authOnAuthStateChanged`.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.1.spec:
```yaml
type: authOnIdTokenChanged
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.user.uid, ""), "items": [], "payload": "", "secret": "",
    "threshold": 0 }}
```

### transportEvent firebase-client/firestoreOnDocumentSnapshot
Subscribes to a single Firestore document and emits an event on every change.

#### Facts
Family: firestore; built by the agent farisi.
The handler input may read the event scope fields: event.snapshot.id, event.snapshot.exists, event.snapshot.metadata, event.snapshot.data.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "firestoreOnDocumentSnapshot", required
- spec.type: required
- spec.documentPath: required
- spec.handler: required
- spec.documentType: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.firestoreOnDocumentSnapshot (WatchUserProfile)
DSL:
```
name: WatchUserProfile
transport: firebase-client
spec:
  type: firestoreOnDocumentSnapshot
  documentPath: ${"users/" + input.userId}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.snapshot.id, "items": [], "payload": string(event.snapshot.data),
      "secret": "", "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_WatchUserProfile = firebase.firestore(config)
            .document(("users/" + input.userId))
            .addSnapshotListener { snapshot, _ ->
            val snapshot = snapshot ?: return@addSnapshotListener
            val event = object { val snapshot = snapshot }
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = event.snapshot.id,
                            items = emptyList(),
                            payload = Runtime.jsonMarshal {
                                jsonElementOfAny(
                                    (event.snapshot.data ?: emptyMap<String, Any?>()),
                                ).toString()
                            },
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("WatchUserProfile", e)
                }
            }
        }
        val WatchUserProfile: () -> Unit = { listener_WatchUserProfile.remove() }
...
                "WatchUserProfile" to WatchUserProfile,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: jsonMarshal, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.3 firestoreOnDocumentSnapshot
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.2.spec:
```yaml
type: firestoreOnDocumentSnapshot
documentPath: ${"users/" + input.userId}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.snapshot.id, "items": [], "payload": string(event.snapshot.data), "secret":
    "", "threshold": 0 }}
```

### transportEvent firebase-client/firestoreOnQuerySnapshot
Subscribes to a Firestore query (collection plus optional constraints).

#### Facts
Family: firestore; built by the agent farisi.
The handler input may read the event scope fields: event.snapshot.size, event.snapshot.empty, event.snapshot.docs, event.snapshot.docChanges, event.snapshot.metadata.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "firestoreOnQuerySnapshot", required
- spec.type: required
- spec.collectionPath: required
- spec.handler: required
- spec.documentType: optional
- spec.queryConstraints: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.firestoreOnQuerySnapshot (WatchActiveUsers)
DSL:
```
name: WatchActiveUsers
transport: firebase-client
spec:
  type: firestoreOnQuerySnapshot
  collectionPath: '"users"'
  queryConstraints:
    where:
      - field: '"active"'
        op: ==
        value: '"true"'
    orderBy:
      - field: '"name"'
        direction: asc
    limit: '50'
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": string(event.snapshot.size), "secret": "",
      "threshold": int(event.snapshot.size) }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_WatchActiveUsers = firebase.firestore(config).collection("users")
                .whereEqualTo("active", "true")
                .orderBy("name")
                .limit(50L.toLong()).addSnapshotListener { snapshot, _ ->
            val snapshot = snapshot ?: return@addSnapshotListener
            val event = object { val snapshot = snapshot }
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = event.snapshot.size().toLong().toString(),
                            secret = "",
                            threshold = event.snapshot.size().toLong(),
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("WatchActiveUsers", e)
                }
            }
        }
        val WatchActiveUsers: () -> Unit = { listener_WatchActiveUsers.remove() }
...
                "WatchActiveUsers" to WatchActiveUsers,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.4 firestoreOnQuerySnapshot
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.3.spec:
```yaml
type: firestoreOnQuerySnapshot
collectionPath: '"users"'
queryConstraints:
  where:
    - field: '"active"'
      op: ==
      value: '"true"'
  orderBy:
    - field: '"name"'
      direction: asc
  limit: '50'
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": string(event.snapshot.size), "secret": "",
    "threshold": int(event.snapshot.size) }}
```

### transportEvent firebase-client/firestoreOnSnapshotsInSync
Fires whenever every active Firestore listener has received a consistent snapshot (no per-event payload).

#### Facts
Family: firestore; built by the agent farisi.
The handler input may read the event scope fields: .
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "firestoreOnSnapshotsInSync", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.firestoreOnSnapshotsInSync (OnAllSynced)
DSL:
```
name: OnAllSynced
transport: firebase-client
spec:
  type: firestoreOnSnapshotsInSync
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold": 0 }}'
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnAllSynced = firebase.firestore(config).addSnapshotsInSyncListener {
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                            userId = "",
                            items = emptyList(),
                            payload = "",
                            secret = "",
                            threshold = 0L,
                        ),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnAllSynced", e)
                }
            }
        }
        val OnAllSynced: () -> Unit = { listener_OnAllSynced.remove() }
...
                "OnAllSynced" to OnAllSynced,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.5 firestoreOnSnapshotsInSync
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.4.spec:
```yaml
type: firestoreOnSnapshotsInSync
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold": 0 }}'
```

### transportEvent firebase-client/rtdbOnValue
Subscribes to the value at a Realtime Database ref.

#### Facts
Family: rtdb; built by the agent qalasadi.
The handler input may read the event scope fields: event.snapshot.key, event.snapshot.exists, event.snapshot.val.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "rtdbOnValue", required
- spec.type: required
- spec.ref: required
- spec.handler: required
- spec.valueType: optional
- spec.queryConstraints: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.rtdbOnValue (WatchUserData)
DSL:
```
name: WatchUserData
transport: firebase-client
spec:
  type: rtdbOnValue
  ref: ${"users/" + input.userId}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
      string(event.snapshot.val), "secret": "", "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_WatchUserData = firebase.rtdb(config)
            .getReference(("users/" + input.userId))
            .addValueEventListener(object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                val event = object { val snapshot = snapshot }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = (event.snapshot.key ?: ""),
                                items = emptyList(),
                                payload = Runtime.jsonMarshal {
                                    jsonElementOfAny(
                                        (event.snapshot.getValue() ?: emptyMap<String, Any?>()),
                                    ).toString()
                                },
                                secret = "",
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("WatchUserData", e)
                    }
                }
            }
            override fun onCancelled(error: DatabaseError) {}
        })
        val WatchUserData: () -> Unit = {
            firebase.rtdb(config)
                .getReference(("users/" + input.userId))
                .removeEventListener(listener_WatchUserData)
        }
...
                "WatchUserData" to WatchUserData,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.database.DataSnapshot; import com.google.firebase.database.DatabaseError; import com.google.firebase.database.ValueEventListener; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: jsonMarshal, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.6 rtdbOnValue
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.5.spec:
```yaml
type: rtdbOnValue
ref: ${"users/" + input.userId}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
    string(event.snapshot.val), "secret": "", "threshold": 0 }}
```

### transportEvent firebase-client/rtdbOnChildAdded
Fires when a new child is added under the configured Realtime Database ref.

#### Facts
Family: rtdb; built by the agent qalasadi.
The handler input may read the event scope fields: event.snapshot.key, event.snapshot.exists, event.snapshot.val, event.previousChildName.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "rtdbOnChildAdded", required
- spec.type: required
- spec.ref: required
- spec.handler: required
- spec.valueType: optional
- spec.queryConstraints: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.rtdbOnChildAdded (OnNewMessage)
DSL:
```
name: OnNewMessage
transport: firebase-client
spec:
  type: rtdbOnChildAdded
  ref: ${"rooms/" + input.roomId + "/messages"}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
      string(event.snapshot.val), "secret": default(event.previousChildName, ""), "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnNewMessage = firebase.rtdb(config)
            .getReference((("rooms/" + input.roomId) + "/messages"))
            .addChildEventListener(object : ChildEventListener {
            override fun onChildAdded(snapshot: DataSnapshot, previousChildName: String?) {
                val event =
                    object { val snapshot = snapshot; val previousChildName = previousChildName }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = (event.snapshot.key ?: ""),
                                items = emptyList(),
                                payload = Runtime.jsonMarshal {
                                    jsonElementOfAny(
                                        (event.snapshot.getValue() ?: emptyMap<String, Any?>()),
                                    ).toString()
                                },
                                secret = (event.previousChildName ?: ""),
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnNewMessage", e)
                    }
                }
            }
            override fun onChildChanged(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildMoved(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildRemoved(snapshot: DataSnapshot) {}
            override fun onCancelled(error: DatabaseError) {}
        })
        val OnNewMessage: () -> Unit = {
            firebase.rtdb(config)
                .getReference((("rooms/" + input.roomId) + "/messages"))
                .removeEventListener(listener_OnNewMessage)
        }
...
                "OnNewMessage" to OnNewMessage,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.database.ChildEventListener; import com.google.firebase.database.DataSnapshot; import com.google.firebase.database.DatabaseError; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: jsonMarshal, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.7 rtdbOnChildAdded / rtdbOnChildChanged / rtdbOnChildMoved
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.6.spec:
```yaml
type: rtdbOnChildAdded
ref: ${"rooms/" + input.roomId + "/messages"}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
    string(event.snapshot.val), "secret": default(event.previousChildName, ""), "threshold": 0 }}
```

### transportEvent firebase-client/rtdbOnChildChanged
Fires when an existing child under the ref changes its value.

#### Facts
The same, word for word, as under "transportEvent firebase-client/rtdbOnChildAdded" above.

#### Fields
- spec.type: "rtdbOnChildChanged", required
- spec.type: required
- spec.ref: required
- spec.handler: required
- spec.valueType: optional
- spec.queryConstraints: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.rtdbOnChildChanged (OnMessageEdited)
DSL:
```
name: OnMessageEdited
transport: firebase-client
spec:
  type: rtdbOnChildChanged
  ref: ${"rooms/" + input.roomId + "/messages"}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
      string(event.snapshot.val), "secret": default(event.previousChildName, ""), "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnMessageEdited = firebase.rtdb(config)
            .getReference((("rooms/" + input.roomId) + "/messages"))
            .addChildEventListener(object : ChildEventListener {
            override fun onChildAdded(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildChanged(snapshot: DataSnapshot, previousChildName: String?) {
                val event =
                    object { val snapshot = snapshot; val previousChildName = previousChildName }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = (event.snapshot.key ?: ""),
                                items = emptyList(),
                                payload = Runtime.jsonMarshal {
                                    jsonElementOfAny(
                                        (event.snapshot.getValue() ?: emptyMap<String, Any?>()),
                                    ).toString()
                                },
                                secret = (event.previousChildName ?: ""),
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnMessageEdited", e)
                    }
                }
            }
            override fun onChildMoved(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildRemoved(snapshot: DataSnapshot) {}
            override fun onCancelled(error: DatabaseError) {}
        })
        val OnMessageEdited: () -> Unit = {
            firebase.rtdb(config)
                .getReference((("rooms/" + input.roomId) + "/messages"))
                .removeEventListener(listener_OnMessageEdited)
        }
...
                "OnMessageEdited" to OnMessageEdited,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.database.ChildEventListener; import com.google.firebase.database.DataSnapshot; import com.google.firebase.database.DatabaseError; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: jsonMarshal, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.7 rtdbOnChildAdded / rtdbOnChildChanged / rtdbOnChildMoved
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.7.spec:
```yaml
type: rtdbOnChildChanged
ref: ${"rooms/" + input.roomId + "/messages"}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
    string(event.snapshot.val), "secret": default(event.previousChildName, ""), "threshold": 0 }}
```

### transportEvent firebase-client/rtdbOnChildMoved
Fires when a child changes ordering under the ref (priority-based reordering).

#### Facts
The same, word for word, as under "transportEvent firebase-client/rtdbOnChildAdded" above.

#### Fields
- spec.type: "rtdbOnChildMoved", required
- spec.type: required
- spec.ref: required
- spec.handler: required
- spec.valueType: optional
- spec.queryConstraints: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.rtdbOnChildMoved (OnItemReordered)
DSL:
```
name: OnItemReordered
transport: firebase-client
spec:
  type: rtdbOnChildMoved
  ref: ${"items/" + input.category}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
      string(event.snapshot.val), "secret": default(event.previousChildName, ""), "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnItemReordered = firebase.rtdb(config)
            .getReference(("items/" + input.category))
            .addChildEventListener(object : ChildEventListener {
            override fun onChildAdded(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildChanged(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildMoved(snapshot: DataSnapshot, previousChildName: String?) {
                val event =
                    object { val snapshot = snapshot; val previousChildName = previousChildName }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = (event.snapshot.key ?: ""),
                                items = emptyList(),
                                payload = Runtime.jsonMarshal {
                                    jsonElementOfAny(
                                        (event.snapshot.getValue() ?: emptyMap<String, Any?>()),
                                    ).toString()
                                },
                                secret = (event.previousChildName ?: ""),
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnItemReordered", e)
                    }
                }
            }
            override fun onChildRemoved(snapshot: DataSnapshot) {}
            override fun onCancelled(error: DatabaseError) {}
        })
        val OnItemReordered: () -> Unit = {
            firebase.rtdb(config)
                .getReference(("items/" + input.category))
                .removeEventListener(listener_OnItemReordered)
        }
...
                "OnItemReordered" to OnItemReordered,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.database.ChildEventListener; import com.google.firebase.database.DataSnapshot; import com.google.firebase.database.DatabaseError; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: jsonMarshal, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.7 rtdbOnChildAdded / rtdbOnChildChanged / rtdbOnChildMoved
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.9.spec:
```yaml
type: rtdbOnChildMoved
ref: ${"items/" + input.category}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
    string(event.snapshot.val), "secret": default(event.previousChildName, ""), "threshold": 0 }}
```

### transportEvent firebase-client/rtdbOnChildRemoved
Fires when a child is removed under the ref. Has no previousChildName field (Firebase JS SDK omits it for removals).

#### Facts
The same, word for word, as under "transportEvent firebase-client/rtdbOnValue" above.

#### Fields
- spec.type: "rtdbOnChildRemoved", required
- spec.type: required
- spec.ref: required
- spec.handler: required
- spec.valueType: optional
- spec.queryConstraints: optional
- spec.options: optional

#### What it compiles into
##### transportEvent.firebase-client.rtdbOnChildRemoved (OnMessageDeleted)
DSL:
```
name: OnMessageDeleted
transport: firebase-client
spec:
  type: rtdbOnChildRemoved
  ref: ${"rooms/" + input.roomId + "/messages"}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
      string(event.snapshot.val), "secret": "", "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnMessageDeleted = firebase.rtdb(config)
            .getReference((("rooms/" + input.roomId) + "/messages"))
            .addChildEventListener(object : ChildEventListener {
            override fun onChildAdded(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildChanged(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildMoved(snapshot: DataSnapshot, previousChildName: String?) {}
            override fun onChildRemoved(snapshot: DataSnapshot) {
                val event = object { val snapshot = snapshot }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = (event.snapshot.key ?: ""),
                                items = emptyList(),
                                payload = Runtime.jsonMarshal {
                                    jsonElementOfAny(
                                        (event.snapshot.getValue() ?: emptyMap<String, Any?>()),
                                    ).toString()
                                },
                                secret = "",
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnMessageDeleted", e)
                    }
                }
            }
            override fun onCancelled(error: DatabaseError) {}
        })
        val OnMessageDeleted: () -> Unit = {
            firebase.rtdb(config)
                .getReference((("rooms/" + input.roomId) + "/messages"))
                .removeEventListener(listener_OnMessageDeleted)
        }
...
                "OnMessageDeleted" to OnMessageDeleted,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.database.ChildEventListener; import com.google.firebase.database.DataSnapshot; import com.google.firebase.database.DatabaseError; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: jsonMarshal, reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.8 rtdbOnChildRemoved

Same shape as `rtdbOnChildAdded` but **without** `event.previousChildName` (Firebase JS SDK
does not surface a previous child for removals).

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.8.spec:
```yaml
type: rtdbOnChildRemoved
ref: ${"rooms/" + input.roomId + "/messages"}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.snapshot.key, ""), "items": [], "payload":
    string(event.snapshot.val), "secret": "", "threshold": 0 }}
```

### transportEvent firebase-client/messagingOnMessage
Fires for each Firebase Cloud Messaging payload received in the foreground.

#### Facts
Family: messaging; built by the agent buzjani.
The handler input may read the event scope fields: event.message.notification, event.message.data, event.message.fcmOptions, event.message.from, event.message.collapseKey, event.message.messageId.
Languages: TypeScript.

#### Fields
- spec.type: "messagingOnMessage", required
- spec.type: required
- spec.handler: required
- spec.messageDataType: optional

#### What it compiles into
##### transportEvent.firebase-client.messagingOnMessage (OnPushReceived)
DSL:
```
name: OnPushReceived
transport: firebase-client
spec:
  type: messagingOnMessage
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.message.from, ""), "items": [], "payload":
      default(event.message.messageId, ""), "secret": "", "threshold": 0 }}
```
Not emitted in Kotlin: Frontend graph "DslTransportFirebaseClientAndroid" failed publish validation: Graph validation errors: FirebaseClientEvents.paths.OnPushReceived: Event type "messagingOnMessage" is not supported for Kotlin frontends

#### Whether the graph in hand supports it
The graph in hand: frontend, android, Kotlin, native.
- Transport firebase-client: 13 of 18 event types are emitted in Kotlin; absent in Kotlin: messagingOnMessage, messagingOnBackgroundMessage, messagingOnRegistered, messagingOnUnregistered, installationsOnIdChange.

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.9 messagingOnMessage
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-web.yaml at paths.10.spec:
```yaml
type: messagingOnMessage
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.message.from, ""), "items": [], "payload":
    default(event.message.messageId, ""), "secret": "", "threshold": 0 }}
```

### transportEvent firebase-client/messagingOnBackgroundMessage
Fires for each FCM payload received while the app is in the background — registered inside a service worker.

#### Facts
The same, word for word, as under "transportEvent firebase-client/messagingOnMessage" above.

#### Fields
- spec.type: "messagingOnBackgroundMessage", required
- spec.type: required
- spec.handler: required
- spec.messageDataType: optional

#### What it compiles into
##### transportEvent.firebase-client.messagingOnBackgroundMessage (OnBgPushReceived)
DSL:
```
name: OnBgPushReceived
transport: firebase-client
spec:
  type: messagingOnBackgroundMessage
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.message.from, ""), "items": [], "payload":
      default(event.message.collapseKey, ""), "secret": "", "threshold": 0 }}
```
Not emitted in Kotlin: Frontend graph "DslTransportFirebaseClientAndroid" failed publish validation: Graph validation errors: FirebaseClientEvents.paths.OnBgPushReceived: Event type "messagingOnBackgroundMessage" is not supported for Kotlin frontends

#### Whether the graph in hand supports it
The same, word for word, as under "transportEvent firebase-client/messagingOnMessage" above.

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.10 messagingOnBackgroundMessage
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-web.yaml at paths.11.spec:
```yaml
type: messagingOnBackgroundMessage
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.message.from, ""), "items": [], "payload":
    default(event.message.collapseKey, ""), "secret": "", "threshold": 0 }}
```

### transportEvent firebase-client/messagingOnRegistered
Fires when the app instance is registered with FCM under its Firebase Installation ID — the only place messaging.register delivers that id.

#### Facts
Family: messaging; built by the agent buzjani.
The handler input may read the event scope fields: event.installationId.
Languages: TypeScript.

#### Fields
- spec.type: "messagingOnRegistered", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.messagingOnRegistered (OnPushRegistered)
DSL:
```
name: OnPushRegistered
transport: firebase-client
spec:
  type: messagingOnRegistered
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.installationId, "items": [], "payload": "registered", "secret": "",
      "threshold": 0 }}
```
Not emitted in Kotlin: Frontend graph "DslTransportFirebaseClientAndroid" failed publish validation: Graph validation errors: FirebaseClientEvents.paths.OnPushRegistered: Event type "messagingOnRegistered" is not supported for Kotlin frontends

#### Whether the graph in hand supports it
The same, word for word, as under "transportEvent firebase-client/messagingOnMessage" above.

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.10a messagingOnRegistered / messagingOnUnregistered
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-web.yaml at paths.12.spec:
```yaml
type: messagingOnRegistered
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.installationId, "items": [], "payload": "registered", "secret": "",
    "threshold": 0 }}
```

### transportEvent firebase-client/messagingOnUnregistered
Fires when the app instance's Firebase Installation ID is no longer registered with FCM (after messaging.unregister).

#### Facts
Family: messaging; built by the agent buzjani.
The handler input may read the event scope fields: event.installationId.
Languages: TypeScript.

#### Fields
- spec.type: "messagingOnUnregistered", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.messagingOnUnregistered (OnPushUnregistered)
DSL:
```
name: OnPushUnregistered
transport: firebase-client
spec:
  type: messagingOnUnregistered
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.installationId, "items": [], "payload": "unregistered", "secret": "",
      "threshold": 0 }}
```
Not emitted in Kotlin: Frontend graph "DslTransportFirebaseClientAndroid" failed publish validation: Graph validation errors: FirebaseClientEvents.paths.OnPushUnregistered: Event type "messagingOnUnregistered" is not supported for Kotlin frontends

#### Whether the graph in hand supports it
The same, word for word, as under "transportEvent firebase-client/messagingOnMessage" above.

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.10a messagingOnRegistered / messagingOnUnregistered
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-web.yaml at paths.13.spec:
```yaml
type: messagingOnUnregistered
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.installationId, "items": [], "payload": "unregistered", "secret": "",
    "threshold": 0 }}
```

### transportEvent firebase-client/storageOnUploadStateChanged
Fires on every progress change of a resumable Cloud Storage upload (running, paused, success, canceled, error).

#### Facts
Family: storage; built by the agent buzjani.
The handler input may read the event scope fields: event.snapshot.bytesTransferred, event.snapshot.totalBytes, event.snapshot.state, event.snapshot.metadata, event.snapshot.ref.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "storageOnUploadStateChanged", required
- spec.type: required
- spec.handler: required
- spec.task: optional
- spec.customMetadataType: optional

#### What it compiles into
##### transportEvent.firebase-client.storageOnUploadStateChanged (OnUploadProgress)
DSL:
```
name: OnUploadProgress
transport: firebase-client
spec:
  type: storageOnUploadStateChanged
  task: ${input.uploadTask}
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": event.snapshot.state, "secret": event.snapshot.ref,
      "threshold": int(event.snapshot.bytesTransferred) }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val task_OnUploadProgress =
            Runtime.requireHandle<UploadTask>((input.uploadTask["value"]), "task")
        val listener_OnUploadProgress = OnProgressListener<UploadTask.TaskSnapshot> { snapshot ->
            val event = object { val snapshot = snapshot }
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase
                            .Input(userId = "", items = emptyList(), payload = when {
                            event.snapshot.task.isCanceled -> "canceled"
                            event.snapshot.task.isComplete && event.snapshot.task.isSuccessful ->
                                "success"
                            event.snapshot.task.isComplete -> "error"
                            event.snapshot.task.isPaused -> "paused"
                            else -> "running"
                        },
                        secret = event.snapshot.storage.path.removePrefix("/"),
                        threshold = event.snapshot.bytesTransferred),
                    )
                } catch (e: Throwable) {
                    Runtime.reportRejectedEvent("OnUploadProgress", e)
                }
            }
        }
        task_OnUploadProgress.addOnProgressListener(listener_OnUploadProgress)
        val OnUploadProgress: () -> Unit = {
            task_OnUploadProgress.removeOnProgressListener(listener_OnUploadProgress)
        }
...
                "OnUploadProgress" to OnUploadProgress,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.google.firebase.storage.OnProgressListener; import com.google.firebase.storage.UploadTask; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent, requireHandle

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.11 storageOnUploadStateChanged
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.10.spec:
```yaml
type: storageOnUploadStateChanged
task: ${input.uploadTask}
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": event.snapshot.state, "secret": event.snapshot.ref,
    "threshold": int(event.snapshot.bytesTransferred) }}
```

### transportEvent firebase-client/remoteConfigOnConfigUpdate
Fires when Remote Config receives an updated template (real-time updates).

#### Facts
Family: remoteConfig; built by the agent buzjani.
The handler input may read the event scope fields: event.config.updatedKeys.
Languages: TypeScript, Kotlin, Swift.

#### Fields
- spec.type: "remoteConfigOnConfigUpdate", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.remoteConfigOnConfigUpdate (OnConfigUpdated)
DSL:
```
name: OnConfigUpdated
transport: firebase-client
spec:
  type: remoteConfigOnConfigUpdate
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": text.join(event.config.updatedKeys, ","), "secret":
      "", "threshold": 0 }}
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val listener_OnConfigUpdated = firebase.remoteConfig(config).addOnConfigUpdateListener(
            object : ConfigUpdateListener {
                override fun onUpdate(configUpdate: ConfigUpdate) {
                val event = object { val config = configUpdate }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = "",
                                items = emptyList(),
                                payload = event.config.updatedKeys.sorted().joinToString(","),
                                secret = "",
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnConfigUpdated", e)
                    }
                }
                }
                override fun onError(error: FirebaseRemoteConfigException) {}
            }
        )
        val OnConfigUpdated: () -> Unit = { listener_OnConfigUpdated.remove() }
...
                "OnConfigUpdated" to OnConfigUpdated,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dsltransportfirebaseclientandroidfrontend.runtime.firebase; import com.google.firebase.remoteconfig.ConfigUpdate; import com.google.firebase.remoteconfig.ConfigUpdateListener; import com.google.firebase.remoteconfig.FirebaseRemoteConfigException; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.12 remoteConfigOnConfigUpdate
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.12.spec:
```yaml
type: remoteConfigOnConfigUpdate
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": text.join(event.config.updatedKeys, ","), "secret":
    "", "threshold": 0 }}
```

### transportEvent firebase-client/appCheckOnTokenChanged
Fires whenever Firebase App Check rotates its attestation token.

#### Facts
Family: appCheck; built by the agent buzjani.
The handler input may read the event scope fields: event.token.
Languages: TypeScript, Kotlin.

#### Fields
- spec.type: "appCheckOnTokenChanged", required
- spec.type: required
- spec.handler: required
- spec.appCheck: required

#### What it compiles into
##### transportEvent.firebase-client.appCheckOnTokenChanged (OnAppCheckToken)
DSL:
```
name: OnAppCheckToken
transport: firebase-client
spec:
  type: appCheckOnTokenChanged
  appCheck: ${input.appCheck}
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": event.token, "secret": "", "threshold": 0 }}'
```
Kotlin:
```
--- src/main/kotlin/frontend/DslTransportFirebaseClientAndroidFrontend/FirebaseClientEvents.kt
        val appCheck_OnAppCheckToken =
            Runtime.requireHandle<FirebaseAppCheck>((input.appCheck["value"]), "appCheck")
        val listener_OnAppCheckToken = object : FirebaseAppCheck.AppCheckListener {
            override fun onAppCheckTokenChanged(token: AppCheckToken) {
                val event = object { val token = token.token }
                CoroutineScope(Dispatchers.IO).launch {
                    try {
                        DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase(
                            DslTransportFirebaseClientAndroidFrontendDslSyntaxShowcase.Input(
                                userId = "",
                                items = emptyList(),
                                payload = event.token,
                                secret = "",
                                threshold = 0L,
                            ),
                        )
                    } catch (e: Throwable) {
                        Runtime.reportRejectedEvent("OnAppCheckToken", e)
                    }
                }
            }
        }
        appCheck_OnAppCheckToken.addAppCheckListener(listener_OnAppCheckToken)
        val OnAppCheckToken: () -> Unit = {
            appCheck_OnAppCheckToken.removeAppCheckListener(listener_OnAppCheckToken)
        }
...
                "OnAppCheckToken" to OnAppCheckToken,
```
Imports: import com.github.primegraph.core.runtime.Runtime; import com.google.firebase.appcheck.AppCheckToken; import com.google.firebase.appcheck.FirebaseAppCheck; import kotlinx.coroutines.CoroutineScope; import kotlinx.coroutines.Dispatchers
Runtime helpers: reportRejectedEvent, requireHandle

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.13 appCheckOnTokenChanged
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-android.yaml at paths.11.spec:
```yaml
type: appCheckOnTokenChanged
appCheck: ${input.appCheck}
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": event.token, "secret": "", "threshold": 0 }}'
```

### transportEvent firebase-client/installationsOnIdChange
Fires whenever the Firebase Installations id changes (e.g. uninstall/reinstall).

#### Facts
Family: installations; built by the agent buzjani.
The handler input may read the event scope fields: event.installationId.
Languages: TypeScript.

#### Fields
- spec.type: "installationsOnIdChange", required
- spec.type: required
- spec.handler: required

#### What it compiles into
##### transportEvent.firebase-client.installationsOnIdChange (OnInstallIdChanged)
DSL:
```
name: OnInstallIdChanged
transport: firebase-client
spec:
  type: installationsOnIdChange
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.installationId, "items": [], "payload": "", "secret": "", "threshold": 0
      }}
```
Not emitted in Kotlin: Frontend graph "DslTransportFirebaseClientAndroid" failed publish validation: Graph validation errors: FirebaseClientEvents.paths.OnInstallIdChanged: Event type "installationsOnIdChange" is not supported for Kotlin frontends

#### Whether the graph in hand supports it
The same, word for word, as under "transportEvent firebase-client/messagingOnMessage" above.

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-client/authOnAuthStateChanged" above.

##### 3.14 installationsOnIdChange
The same, word for word, as under "The firebase-client transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-client-web.yaml at paths.17.spec:
```yaml
type: installationsOnIdChange
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": event.installationId, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
```
