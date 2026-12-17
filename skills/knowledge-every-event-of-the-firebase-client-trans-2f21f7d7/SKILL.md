---
name: knowledge-every-event-of-the-firebase-client-trans-2f21f7d7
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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnUserLogin: () => void;
...
  const OnUserLogin: () => void = registerListener('OnUserLogin', () =>
    fbAuth.onAuthStateChanged(firebase.auth(config), async (user) => {
      const event = { user };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.user?.uid ?? ""),
          "items": [],
          "payload": (event.user?.email ?? ""),
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnUserLogin', error);
      }
    }),
  );
...
      OnUserLogin,
```
Imports: import * as fbAuth from 'firebase/auth';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnTokenRefresh: () => void;
...
  const OnTokenRefresh: () => void = registerListener('OnTokenRefresh', () =>
    fbAuth.onIdTokenChanged(firebase.auth(config), async (user) => {
      const event = { user };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.user?.uid ?? ""),
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnTokenRefresh', error);
      }
    }),
  );
...
      OnTokenRefresh,
```
Imports: import * as fbAuth from 'firebase/auth';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    WatchUserProfile: () => void;
...
  const WatchUserProfile: () => void = registerListener('WatchUserProfile', () =>
    fbFirestore.onSnapshot(fbFirestore.doc(firebase.firestore(config), "users/" + input.userId), async (snapshot) => {
      const event = { snapshot };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": event.snapshot.id,
          "items": [],
          "payload": (JSON.stringify(
            ((event.snapshot.data() as { [key: string]: any }) as { [key: string]: any }),
            runtime.jsonKeyOrder,
          ) ??
            "null"),
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('WatchUserProfile', error);
      }
    }),
  );
...
      WatchUserProfile,
```
Imports: import * as fbFirestore from 'firebase/firestore';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    WatchActiveUsers: () => void;
...
  const WatchActiveUsers: () => void = registerListener('WatchActiveUsers', () =>
    fbFirestore.onSnapshot(
      fbFirestore.query(
        fbFirestore.collection(firebase.firestore(config), "users"),
        fbFirestore.where("active", '==', "true"),
        fbFirestore.orderBy("name", 'asc'),
        fbFirestore.limit(50),
      ),
      async (snapshot) => {
      const event = { snapshot };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": String(event.snapshot.size),
          "secret": "",
          "threshold": event.snapshot.size,
        });
      } catch (error) {
        reportRejectedEvent('WatchActiveUsers', error);
      }
    }),
  );
...
      WatchActiveUsers,
```
Imports: import * as fbFirestore from 'firebase/firestore';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnAllSynced: () => void;
...
  const OnAllSynced: () => void = registerListener('OnAllSynced', () =>
    fbFirestore.onSnapshotsInSync(firebase.firestore(config), async () => {
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnAllSynced', error);
      }
    }),
  );
...
      OnAllSynced,
```
Imports: import * as fbFirestore from 'firebase/firestore';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    WatchUserData: () => void;
...
  const WatchUserData: () => void = registerListener('WatchUserData', () =>
    fbDatabase.onValue(fbDatabase.ref(firebase.rtdb(config), "users/" + input.userId), async (snapshot) => {
      const event = { snapshot };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.snapshot.key ?? ""),
          "items": [],
          "payload": (JSON.stringify(
            ((event.snapshot.val() as { [key: string]: any }) as { [key: string]: any }),
            runtime.jsonKeyOrder,
          ) ??
            "null"),
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('WatchUserData', error);
      }
    }),
  );
...
      WatchUserData,
```
Imports: import * as fbDatabase from 'firebase/database';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnNewMessage: () => void;
...
  const OnNewMessage: () => void = registerListener('OnNewMessage', () =>
    fbDatabase.onChildAdded(
      fbDatabase.ref(firebase.rtdb(config), "rooms/" + input.roomId + "/messages"),
      async (snapshot, previousChildName) => {
      const event = { snapshot, previousChildName };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.snapshot.key ?? ""),
          "items": [],
          "payload": (JSON.stringify(
            ((event.snapshot.val() as { [key: string]: any }) as { [key: string]: any }),
            runtime.jsonKeyOrder,
          ) ??
            "null"),
          "secret": (event.previousChildName ?? ""),
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnNewMessage', error);
      }
    }),
  );
...
      OnNewMessage,
```
Imports: import * as fbDatabase from 'firebase/database';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnMessageEdited: () => void;
...
  const OnMessageEdited: () => void = registerListener('OnMessageEdited', () =>
    fbDatabase.onChildChanged(
      fbDatabase.ref(firebase.rtdb(config), "rooms/" + input.roomId + "/messages"),
      async (snapshot, previousChildName) => {
      const event = { snapshot, previousChildName };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.snapshot.key ?? ""),
          "items": [],
          "payload": (JSON.stringify(
            ((event.snapshot.val() as { [key: string]: any }) as { [key: string]: any }),
            runtime.jsonKeyOrder,
          ) ??
            "null"),
          "secret": (event.previousChildName ?? ""),
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnMessageEdited', error);
      }
    }),
  );
...
      OnMessageEdited,
```
Imports: import * as fbDatabase from 'firebase/database';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnItemReordered: () => void;
...
  const OnItemReordered: () => void = registerListener('OnItemReordered', () =>
    fbDatabase.onChildMoved(
      fbDatabase.ref(firebase.rtdb(config), "items/" + input.category),
      async (snapshot, previousChildName) => {
      const event = { snapshot, previousChildName };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.snapshot.key ?? ""),
          "items": [],
          "payload": (JSON.stringify(
            ((event.snapshot.val() as { [key: string]: any }) as { [key: string]: any }),
            runtime.jsonKeyOrder,
          ) ??
            "null"),
          "secret": (event.previousChildName ?? ""),
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnItemReordered', error);
      }
    }),
  );
...
      OnItemReordered,
```
Imports: import * as fbDatabase from 'firebase/database';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnMessageDeleted: () => void;
...
  const OnMessageDeleted: () => void = registerListener('OnMessageDeleted', () =>
    fbDatabase.onChildRemoved(
      fbDatabase.ref(firebase.rtdb(config), "rooms/" + input.roomId + "/messages"),
      async (snapshot) => {
      const event = { snapshot };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.snapshot.key ?? ""),
          "items": [],
          "payload": (JSON.stringify(
            ((event.snapshot.val() as { [key: string]: any }) as { [key: string]: any }),
            runtime.jsonKeyOrder,
          ) ??
            "null"),
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnMessageDeleted', error);
      }
    }),
  );
...
      OnMessageDeleted,
```
Imports: import * as fbDatabase from 'firebase/database';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnPushReceived: () => void;
...
  const OnPushReceived: () => void = registerListener('OnPushReceived', () =>
    fbMessaging.onMessage(firebase.messaging(config), async (payload) => {
      const event = { message: payload };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.message.from ?? ""),
          "items": [],
          "payload": (event.message.messageId ?? ""),
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnPushReceived', error);
      }
    }),
  );
...
      OnPushReceived,
```
Imports: import * as fbMessaging from 'firebase/messaging';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
import * as fbMessagingSw from 'firebase/messaging/sw';
...
    OnBgPushReceived: () => void;
...
  const OnBgPushReceived: () => void = registerListener('OnBgPushReceived', () =>
    fbMessagingSw.onBackgroundMessage(firebase.messagingSw(config), async (payload) => {
      const event = { message: payload };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": (event.message.from ?? ""),
          "items": [],
          "payload": (event.message.collapseKey ?? ""),
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnBgPushReceived', error);
      }
    }),
  );
...
      OnBgPushReceived,
--- src/runtime/firebase.ts
import { getMessaging as getMessagingSw } from 'firebase/messaging/sw';
...
  messagingSw: (config?: FirebaseOptions) => getMessagingSw(getFirebaseApp(config)),
```
Imports: import * as fbMessagingSw from 'firebase/messaging/sw';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { getMessaging as getMessagingSw } from 'firebase/messaging/sw';; import { initializeApp, getApps, type FirebaseApp, type FirebaseOptions } from 'firebase/app';; import { getMessaging } from 'firebase/messaging';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnPushRegistered: () => void;
...
  const OnPushRegistered: () => void = registerListener('OnPushRegistered', () =>
    fbMessaging.onRegistered(firebase.messaging(config), async (installationId) => {
      const event = { installationId };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": event.installationId,
          "items": [],
          "payload": "registered",
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnPushRegistered', error);
      }
    }),
  );
...
      OnPushRegistered,
```
Imports: import * as fbMessaging from 'firebase/messaging';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
    OnPushUnregistered: () => void;
...
  const OnPushUnregistered: () => void = registerListener('OnPushUnregistered', () =>
    fbMessaging.onUnregistered(firebase.messaging(config), async (installationId) => {
      const event = { installationId };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": event.installationId,
          "items": [],
          "payload": "unregistered",
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnPushUnregistered', error);
      }
    }),
  );
...
      OnPushUnregistered,
```
Imports: import * as fbMessaging from 'firebase/messaging';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
import type { UploadTask } from 'firebase/storage';
...
    OnUploadProgress: () => void;
...
  const OnUploadProgress: () => void = registerListener('OnUploadProgress', () =>
    (() => {
      const uploadTask = runtime.requireHandle<UploadTask>((input.uploadTask).value, 'task');
      return uploadTask.on('state_changed', async (snapshot) => {
      const event = { snapshot };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": event.snapshot.state,
          "secret": event.snapshot.ref.fullPath,
          "threshold": event.snapshot.bytesTransferred,
        });
      } catch (error) {
        reportRejectedEvent('OnUploadProgress', error);
      }
      }) as () => void;
    })(),
  );
...
      OnUploadProgress,
```
Imports: import type { UploadTask } from 'firebase/storage';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: requireHandle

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
import * as fbRemoteConfig from 'firebase/remote-config';
...
    OnConfigUpdated: () => void;
...
  const OnConfigUpdated: () => void = registerListener('OnConfigUpdated', () =>
    fbRemoteConfig.onConfigUpdate(firebase.remoteConfig(config), {
      next: async (configUpdate) => {
          const event = { config: { updatedKeys: [...configUpdate.getUpdatedKeys()].sort() } };
          try {
            await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
              "userId": "",
              "items": [],
              "payload": event.config.updatedKeys.join(","),
              "secret": "",
              "threshold": 0,
            });
          } catch (error) {
            reportRejectedEvent('OnConfigUpdated', error);
          }
      },
      error: () => {},
      complete: () => {},
    }),
  );
...
      OnConfigUpdated,
```
Imports: import * as fbRemoteConfig from 'firebase/remote-config';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
import * as fbAppCheck from 'firebase/app-check';
...
    OnAppCheckToken: () => void;
...
  const OnAppCheckToken: () => void = registerListener('OnAppCheckToken', () =>
    fbAppCheck.onTokenChanged(
      runtime.requireHandle<fbAppCheck.AppCheck>((input.appCheck).value, 'appCheck'),
      async (tokenResult) => {
      const event = { token: tokenResult.token };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": event.token,
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnAppCheckToken', error);
      }
    }),
  );
...
      OnAppCheckToken,
```
Imports: import * as fbAppCheck from 'firebase/app-check';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: requireHandle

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
TypeScript:
```
--- src/frontend/DslTransportFirebaseClientWebFrontend/FirebaseClientEvents.ts
import * as fbInstallations from 'firebase/installations';
...
    OnInstallIdChanged: () => void;
...
  const OnInstallIdChanged: () => void = registerListener('OnInstallIdChanged', () =>
    fbInstallations.onIdChange(firebase.installations(config), async (installationId) => {
      const event = { installationId };
      try {
        await DslTransportFirebaseClientWebFrontend.DslSyntaxShowcase({
          "userId": event.installationId,
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        });
      } catch (error) {
        reportRejectedEvent('OnInstallIdChanged', error);
      }
    }),
  );
...
      OnInstallIdChanged,
--- src/runtime/firebase.ts
import { getInstallations } from 'firebase/installations';
...
  installations: (config?: FirebaseOptions) => getInstallations(getFirebaseApp(config)),
```
Imports: import * as fbInstallations from 'firebase/installations';; import * as DslTransportFirebaseClientWebFrontend from './index.ts';; import { configureFirebaseServices, firebase, registerListener, reportRejectedEvent } from '../../runtime/firebase.ts';; import { getInstallations } from 'firebase/installations';; import { initializeApp, getApps, type FirebaseApp, type FirebaseOptions } from 'firebase/app';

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
