---
name: knowledge-every-method-of-the-firebase-client-sdk-e0821be5
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every method of the Firebase client SDK in TypeScript

### extensionMethod frontend:firebase.firestore.addDoc
An extension method on the frontend, called as `firebase.firestore.addDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: AppModelType; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; path: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.9.action:
```yaml
kind: call
call: firebase.firestore.addDoc
input: '${{ "path": input.collectionPath, "data": { "status": "active", "total": 0 } }}'
result: newDoc
```

### extensionMethod frontend:firebase.firestore.getDoc
An extension method on the frontend, called as `firebase.firestore.getDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean; id: string; data?: AppModelType }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.0.action:
```yaml
kind: call
call: firebase.firestore.getDoc
input: '${{ "path": input.documentPath }}'
result: doc
```

### extensionMethod frontend:firebase.firestore.getDocFromCache
An extension method on the frontend, called as `firebase.firestore.getDocFromCache`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean; id: string; data?: AppModelType }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.1.action:
```yaml
kind: call
call: firebase.firestore.getDocFromCache
input: '${{ "path": input.documentPath }}'
result: cachedDoc
```

### extensionMethod frontend:firebase.firestore.getDocFromServer
An extension method on the frontend, called as `firebase.firestore.getDocFromServer`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean; id: string; data?: AppModelType }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.2.action:
```yaml
kind: call
call: firebase.firestore.getDocFromServer
input: '${{ "path": input.documentPath }}'
result: freshDoc
```

### extensionMethod frontend:firebase.firestore.setDoc
An extension method on the frontend, called as `firebase.firestore.setDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: AppModelType; merge?: boolean; mergeFields?: string[]; transforms?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.10.action:
```yaml
kind: call
call: firebase.firestore.setDoc
input: '${{ "path": input.documentPath, "data": { "status": "active" }, "merge": true }}'
```

### extensionMethod frontend:firebase.firestore.updateDoc
An extension method on the frontend, called as `firebase.firestore.updateDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: AppModelType; transforms?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.11.action:
```yaml
kind: call
call: firebase.firestore.updateDoc
input: '${{ "path": input.documentPath, "data": { "status": "archived" } }}'
```

### extensionMethod frontend:firebase.firestore.deleteDoc
An extension method on the frontend, called as `firebase.firestore.deleteDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.18.action:
```yaml
kind: call
call: firebase.firestore.deleteDoc
input: '${{ "path": input.documentPath }}'
```

### extensionMethod frontend:firebase.firestore.getDocs
An extension method on the frontend, called as `firebase.firestore.getDocs`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; limitToLast?: integer; startAt?: {…}[]; startAfter?: {…}[]; endAt?: {…}[]; endBefore?: {…}[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { exists: boolean; id: string; data?: AppModelType }[]; size: integer; empty: boolean }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.3.action:
```yaml
kind: call
call: firebase.firestore.getDocs
input: >-
  ${{ "collectionPath": input.collectionPath, "filters": [{ "field": "status", "op": "==", "value":
  "active" }], "limit": 10 }}
result: queryResult
```

### extensionMethod frontend:firebase.firestore.getDocsFromCache
An extension method on the frontend, called as `firebase.firestore.getDocsFromCache`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; limitToLast?: integer; startAt?: {…}[]; startAfter?: {…}[]; endAt?: {…}[]; endBefore?: {…}[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { exists: boolean; id: string; data?: AppModelType }[]; size: integer; empty: boolean }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.5.action:
```yaml
kind: call
call: firebase.firestore.getDocsFromCache
input: >-
  ${{ "collectionPath": input.collectionPath, "orderBy": [{ "field": "placedAt", "direction": "desc"
  }], "limit": 20 }}
result: cachedOrders
```

### extensionMethod frontend:firebase.firestore.getDocsFromServer
An extension method on the frontend, called as `firebase.firestore.getDocsFromServer`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; limitToLast?: integer; startAt?: {…}[]; startAfter?: {…}[]; endAt?: {…}[]; endBefore?: {…}[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { exists: boolean; id: string; data?: AppModelType }[]; size: integer; empty: boolean }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.6.action:
```yaml
kind: call
call: firebase.firestore.getDocsFromServer
input: >-
  ${{ "collectionPath": input.collectionPath, "orderBy": [{ "field": "placedAt", "direction": "desc"
  }], "limit": 20 }}
result: freshOrders
```

### extensionMethod frontend:firebase.firestore.getCountFromServer
An extension method on the frontend, called as `firebase.firestore.getCountFromServer`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ count: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.7.action:
```yaml
kind: call
call: firebase.firestore.getCountFromServer
input: >-
  ${{ "collectionPath": input.collectionPath, "filters": [{ "field": "status", "op": "==", "value":
  "active" }] }}
result: activeCount
```

### extensionMethod frontend:firebase.firestore.getAggregateFromServer
An extension method on the frontend, called as `firebase.firestore.getAggregateFromServer`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; aggregates: { alias: string; op: string; field?: string }[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ results: object }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.8.action:
```yaml
kind: call
call: firebase.firestore.getAggregateFromServer
input: >-
  ${{ "collectionPath": input.collectionPath, "filters": [{ "field": "status", "op": "==", "value":
  "active" }], "aggregates": [{ "alias": "orders", "op": "count" }, { "alias": "revenue", "op":
  "sum", "field": "total" }, { "alias": "averageTotal", "op": "average", "field": "total" }] }}
result: orderStats
```

### extensionMethod frontend:firebase.firestore.runTransaction
An extension method on the frontend, called as `firebase.firestore.runTransaction`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ body: string; ctxName?: string; payload?: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/PCu_-nBpMd3vSabqcYURi.yaml at RunSyncGlobalCollectionsTx.steps.0.action:
```yaml
kind: call
call: firebase.firestore.runTransaction
input: >-
  ${{ "body": "#/SyncGlobalCollectionsTxBody", "ctxName": "ctx", "payload": { "tx": ctx.tx,
  "projectId": input.projectId } }}
```

### extensionMethod frontend:firebase.firestore.writeBatch
An extension method on the frontend, called as `firebase.firestore.writeBatch`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ operations: { op: string; path: string; data?: {  }; merge?: boolean; transforms?: object }[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.12.action:
```yaml
kind: call
call: firebase.firestore.writeBatch
input: >-
  ${{ "operations": [{ "op": "set", "path": input.collectionPath + "/" + input.orderId, "data": {
  "status": "active" }, "merge": true }, { "op": "update", "path": input.documentPath, "data": {
  "status": "batched" } }, { "op": "delete", "path": "drafts/" + input.orderId }] }}
```

### extensionMethod frontend:firebase.firestore.enableNetwork
An extension method on the frontend, called as `firebase.firestore.enableNetwork`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.16.action:
```yaml
kind: call
call: firebase.firestore.enableNetwork
input: ${void}
```

### extensionMethod frontend:firebase.firestore.disableNetwork
An extension method on the frontend, called as `firebase.firestore.disableNetwork`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.15.action:
```yaml
kind: call
call: firebase.firestore.disableNetwork
input: ${void}
```

### extensionMethod frontend:firebase.firestore.waitForPendingWrites
An extension method on the frontend, called as `firebase.firestore.waitForPendingWrites`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.14.action:
```yaml
kind: call
call: firebase.firestore.waitForPendingWrites
input: ${void}
```

### extensionMethod frontend:firebase.firestore.setLogLevel
An extension method on the frontend, called as `firebase.firestore.setLogLevel`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ logLevel: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFirestore.steps.13.action:
```yaml
kind: call
call: firebase.firestore.setLogLevel
input: '${{ "logLevel": "debug" }}'
```

### extensionMethod frontend:firebase.firestore.txGetDoc
An extension method on the frontend, called as `firebase.firestore.txGetDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean; id: string; data?: AppModelType }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientSettleOrderTx.steps.0.action:
```yaml
kind: call
call: firebase.firestore.txGetDoc
input: '${{ "tx": input.tx, "path": "orders/" + input.orderId }}'
result: order
```

### extensionMethod frontend:firebase.firestore.txSetDoc
An extension method on the frontend, called as `firebase.firestore.txSetDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; data: AppModelType; merge?: boolean; mergeFields?: string[]; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientSettleOrderTx.steps.3.action:
```yaml
kind: call
call: firebase.firestore.txSetDoc
input: >-
  ${{ "tx": input.tx, "path": "summaries/" + input.orderId, "data": { "receiptId": receipt.id },
  "merge": true }}
```

### extensionMethod frontend:firebase.firestore.txUpdateDoc
An extension method on the frontend, called as `firebase.firestore.txUpdateDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; data: AppModelType; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientSettleOrderTx.steps.1.action:
```yaml
kind: call
call: firebase.firestore.txUpdateDoc
input: '${{ "tx": input.tx, "path": "orders/" + input.orderId, "data": { "status": "paid" } }}'
```

### extensionMethod frontend:firebase.firestore.txDeleteDoc
An extension method on the frontend, called as `firebase.firestore.txDeleteDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientSettleOrderTx.steps.4.action:
```yaml
kind: call
call: firebase.firestore.txDeleteDoc
input: '${{ "tx": input.tx, "path": "reservations/" + input.orderId }}'
```

### extensionMethod frontend:firebase.firestore.txAddDoc
An extension method on the frontend, called as `firebase.firestore.txAddDoc`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; data: AppModelType; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; path: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientSettleOrderTx.steps.2.action:
```yaml
kind: call
call: firebase.firestore.txAddDoc
input: '${{ "tx": input.tx, "path": "receipts", "data": { "orderId": input.orderId } }}'
result: receipt
```

### extensionMethod frontend:firebase.firestore.callConnector
An extension method on the frontend, called as `firebase.firestore.callConnector`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-admin-go.yaml at steps.0.action:
```yaml
kind: call
call: firebase.firestore.callConnector
input: >-
  ${{ "operation": "dsl-database-connector-firestore.yaml#/GetOrder", "args": { "orderId":
  input.orderId } }}
result: connectorOrder
```

### extensionMethod frontend:firebase.auth.createUserWithEmailAndPassword
An extension method on the frontend, called as `firebase.auth.createUserWithEmailAndPassword`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; password: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.3.action:
```yaml
kind: call
call: firebase.auth.createUserWithEmailAndPassword
input: '${{ "email": input.email, "password": input.password }}'
result: newUser
```

### extensionMethod frontend:firebase.auth.signInWithEmailAndPassword
An extension method on the frontend, called as `firebase.auth.signInWithEmailAndPassword`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; password: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.4.action:
```yaml
kind: call
call: firebase.auth.signInWithEmailAndPassword
input: '${{ "email": input.email, "password": input.password }}'
result: userCred
```

### extensionMethod frontend:firebase.auth.signInWithEmailLink
An extension method on the frontend, called as `firebase.auth.signInWithEmailLink`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; emailLink?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.15.action:
```yaml
kind: call
call: firebase.auth.signInWithEmailLink
input: '${{ "email": input.email, "emailLink": input.emailLink }}'
result: linkUser
```

### extensionMethod frontend:firebase.auth.signInAnonymously
An extension method on the frontend, called as `firebase.auth.signInAnonymously`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.5.action:
```yaml
kind: call
call: firebase.auth.signInAnonymously
input: ${void}
result: guest
```

### extensionMethod frontend:firebase.auth.signInWithCredential
An extension method on the frontend, called as `firebase.auth.signInWithCredential`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; idToken?: string; accessToken?: string; rawNonce?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.8.action:
```yaml
kind: call
call: firebase.auth.signInWithCredential
input: '${{ "providerId": "google.com", "idToken": input.googleIdToken }}'
result: googleUser
```

### extensionMethod frontend:firebase.auth.signInWithCustomToken
An extension method on the frontend, called as `firebase.auth.signInWithCustomToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ token: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.7.action:
```yaml
kind: call
call: firebase.auth.signInWithCustomToken
input: '${{ "token": input.customToken }}'
result: tokenUser
```

### extensionMethod frontend:firebase.auth.signInWithRedirect
An extension method on the frontend, called as `firebase.auth.signInWithRedirect`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; scopes?: string[]; customParameters?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.13.action:
```yaml
kind: call
call: firebase.auth.signInWithRedirect
input: '${{ "providerId": "github.com" }}'
```

### extensionMethod frontend:firebase.auth.signInWithPopup
An extension method on the frontend, called as `firebase.auth.signInWithPopup`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; scopes?: string[]; customParameters?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.12.action:
```yaml
kind: call
call: firebase.auth.signInWithPopup
input: >-
  ${{ "providerId": "github.com", "scopes": ["user:email"], "customParameters": { "allow_signup":
  "false" } }}
result: popupUser
```

### extensionMethod frontend:firebase.auth.signInWithPhoneNumber
An extension method on the frontend, called as `firebase.auth.signInWithPhoneNumber`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ phoneNumber: string; appVerifier: { kind: string; value: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ confirmationResult: { kind: string; value: {…} } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.15.action:
```yaml
kind: call
call: firebase.auth.signInWithPhoneNumber
input: '${{ "phoneNumber": input.phoneNumber, "appVerifier": input.recaptchaVerifier }}'
result: phoneSignIn
```

### extensionMethod frontend:firebase.auth.confirmPhoneCode
An extension method on the frontend, called as `firebase.auth.confirmPhoneCode`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ confirmationResult: { kind: string; value: {…} }; code: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.16.action:
```yaml
kind: call
call: firebase.auth.confirmPhoneCode
input: '${{ "confirmationResult": phoneSignIn.confirmationResult, "code": input.smsCode }}'
result: phoneUser
```

### extensionMethod frontend:firebase.auth.signOut
An extension method on the frontend, called as `firebase.auth.signOut`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.37.action:
```yaml
kind: call
call: firebase.auth.signOut
input: ${void}
```

### extensionMethod frontend:firebase.auth.linkWithCredential
An extension method on the frontend, called as `firebase.auth.linkWithCredential`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; idToken?: string; accessToken?: string; rawNonce?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.16.action:
```yaml
kind: call
call: firebase.auth.linkWithCredential
input: '${{ "providerId": "google.com", "idToken": input.googleIdToken }}'
result: linkedUser
```

### extensionMethod frontend:firebase.auth.linkWithRedirect
An extension method on the frontend, called as `firebase.auth.linkWithRedirect`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; scopes?: string[]; customParameters?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.24.action:
```yaml
kind: call
call: firebase.auth.linkWithRedirect
input: '${{ "providerId": "github.com" }}'
```

### extensionMethod frontend:firebase.auth.linkWithPopup
An extension method on the frontend, called as `firebase.auth.linkWithPopup`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; scopes?: string[]; customParameters?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.23.action:
```yaml
kind: call
call: firebase.auth.linkWithPopup
input: '${{ "providerId": "github.com" }}'
result: popupLinkedUser
```

### extensionMethod frontend:firebase.auth.linkWithPhoneNumber
An extension method on the frontend, called as `firebase.auth.linkWithPhoneNumber`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ phoneNumber: string; appVerifier: { kind: string; value: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ confirmationResult: { kind: string; value: {…} } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.25.action:
```yaml
kind: call
call: firebase.auth.linkWithPhoneNumber
input: '${{ "phoneNumber": input.phoneNumber, "appVerifier": input.recaptchaVerifier }}'
result: phoneLink
```

### extensionMethod frontend:firebase.auth.unlink
An extension method on the frontend, called as `firebase.auth.unlink`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid?: string; email?: string; displayName?: string; photoURL?: string; emailVerified?: boolean; isAnonymous?: boolean; phoneNumber?: string; providerId?: string; tenantId?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.18.action:
```yaml
kind: call
call: firebase.auth.unlink
input: '${{ "providerId": "github.com" }}'
result: unlinkedUser
```

### extensionMethod frontend:firebase.auth.reauthenticateWithCredential
An extension method on the frontend, called as `firebase.auth.reauthenticateWithCredential`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; idToken?: string; accessToken?: string; rawNonce?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.19.action:
```yaml
kind: call
call: firebase.auth.reauthenticateWithCredential
input: '${{ "providerId": "google.com", "idToken": input.googleIdToken }}'
result: reauthenticated
```

### extensionMethod frontend:firebase.auth.reauthenticateWithRedirect
An extension method on the frontend, called as `firebase.auth.reauthenticateWithRedirect`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; scopes?: string[]; customParameters?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.29.action:
```yaml
kind: call
call: firebase.auth.reauthenticateWithRedirect
input: '${{ "providerId": "github.com" }}'
```

### extensionMethod frontend:firebase.auth.reauthenticateWithPopup
An extension method on the frontend, called as `firebase.auth.reauthenticateWithPopup`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; scopes?: string[]; customParameters?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.28.action:
```yaml
kind: call
call: firebase.auth.reauthenticateWithPopup
input: '${{ "providerId": "github.com" }}'
result: popupReauthenticated
```

### extensionMethod frontend:firebase.auth.reauthenticateWithPhoneNumber
An extension method on the frontend, called as `firebase.auth.reauthenticateWithPhoneNumber`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ phoneNumber: string; appVerifier: { kind: string; value: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ confirmationResult: { kind: string; value: {…} } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.30.action:
```yaml
kind: call
call: firebase.auth.reauthenticateWithPhoneNumber
input: '${{ "phoneNumber": input.phoneNumber, "appVerifier": input.recaptchaVerifier }}'
result: phoneReauth
```

### extensionMethod frontend:firebase.auth.sendPasswordResetEmail
An extension method on the frontend, called as `firebase.auth.sendPasswordResetEmail`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; actionCodeSettings?: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; installApp?: boolean; minimumVersion?: string }; linkDomain?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.29.action:
```yaml
kind: call
call: firebase.auth.sendPasswordResetEmail
input: '${{ "email": input.email }}'
```

### extensionMethod frontend:firebase.auth.confirmPasswordReset
An extension method on the frontend, called as `firebase.auth.confirmPasswordReset`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ oobCode: string; newPassword: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.32.action:
```yaml
kind: call
call: firebase.auth.confirmPasswordReset
input: '${{ "oobCode": input.oobCode, "newPassword": input.newPassword }}'
```

### extensionMethod frontend:firebase.auth.verifyPasswordResetCode
An extension method on the frontend, called as `firebase.auth.verifyPasswordResetCode`.

#### Facts
Languages: TypeScript, Kotlin.

#### Fields
Input: {"kind":"inline","preview":"{ oobCode: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ email: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.31.action:
```yaml
kind: call
call: firebase.auth.verifyPasswordResetCode
input: '${{ "oobCode": input.oobCode }}'
result: resetFor
```

### extensionMethod frontend:firebase.auth.sendEmailVerification
An extension method on the frontend, called as `firebase.auth.sendEmailVerification`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ actionCodeSettings?: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; installApp?: boolean; minimumVersion?: string }; linkDomain?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.28.action:
```yaml
kind: call
call: firebase.auth.sendEmailVerification
input: '${{ "actionCodeSettings": { "url": "https://app.example.com/verified" } }}'
```

### extensionMethod frontend:firebase.auth.verifyBeforeUpdateEmail
An extension method on the frontend, called as `firebase.auth.verifyBeforeUpdateEmail`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ newEmail: string; actionCodeSettings?: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; installApp?: boolean; minimumVersion?: string }; linkDomain?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.25.action:
```yaml
kind: call
call: firebase.auth.verifyBeforeUpdateEmail
input: >-
  ${{ "newEmail": input.newEmail, "actionCodeSettings": { "url":
  "https://app.example.com/email-changed" } }}
```

### extensionMethod frontend:firebase.auth.sendSignInLinkToEmail
An extension method on the frontend, called as `firebase.auth.sendSignInLinkToEmail`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; actionCodeSettings: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; installApp?: boolean; minimumVersion?: string }; linkDomain?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.13.action:
```yaml
kind: call
call: firebase.auth.sendSignInLinkToEmail
input: >-
  ${{ "email": input.email, "actionCodeSettings": { "url": "https://app.example.com/finish-sign-in",
  "handleCodeInApp": true, "iOS": { "bundleId": "com.example.app" }, "android": { "packageName":
  "com.example.app", "installApp": true, "minimumVersion": "12" } } }}
```

### extensionMethod frontend:firebase.auth.applyActionCode
An extension method on the frontend, called as `firebase.auth.applyActionCode`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ oobCode: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.33.action:
```yaml
kind: call
call: firebase.auth.applyActionCode
input: '${{ "oobCode": input.oobCode }}'
```

### extensionMethod frontend:firebase.auth.checkActionCode
An extension method on the frontend, called as `firebase.auth.checkActionCode`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ oobCode: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ operation?: string; data?: { email?: string; previousEmail?: string; multiFactorInfo?: { uid: string; displayName?: string; factorId: string; enrollmentTime: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.30.action:
```yaml
kind: call
call: firebase.auth.checkActionCode
input: '${{ "oobCode": input.oobCode }}'
result: actionInfo
```

### extensionMethod frontend:firebase.auth.isSignInWithEmailLink
An extension method on the frontend, called as `firebase.auth.isSignInWithEmailLink`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ emailLink: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ result: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.14.action:
```yaml
kind: call
call: firebase.auth.isSignInWithEmailLink
input: '${{ "emailLink": input.emailLink }}'
result: linkCheck
```

### extensionMethod frontend:firebase.auth.parseActionCodeURL
An extension method on the frontend, called as `firebase.auth.parseActionCodeURL`.

#### Facts
Languages: TypeScript, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ link: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ apiKey?: string; code?: string; continueUrl?: string; languageCode?: string; operation?: string; tenantId?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-ios.yaml at FirebaseClientAuth.steps.15.action:
```yaml
kind: call
call: firebase.auth.parseActionCodeURL
input: '${{ "link": input.emailLink }}'
result: actionCodeUrl
```

### extensionMethod frontend:firebase.auth.updateProfile
An extension method on the frontend, called as `firebase.auth.updateProfile`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ displayName?: string; photoURL?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.24.action:
```yaml
kind: call
call: firebase.auth.updateProfile
input: '${{ "displayName": "Ada Lovelace", "photoURL": "https://app.example.com/avatars/ada.png" }}'
```

### extensionMethod frontend:firebase.auth.updatePassword
An extension method on the frontend, called as `firebase.auth.updatePassword`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ newPassword: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.26.action:
```yaml
kind: call
call: firebase.auth.updatePassword
input: '${{ "newPassword": input.newPassword }}'
```

### extensionMethod frontend:firebase.auth.updatePhoneNumber
An extension method on the frontend, called as `firebase.auth.updatePhoneNumber`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ verificationId: string; verificationCode: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.27.action:
```yaml
kind: call
call: firebase.auth.updatePhoneNumber
input: '${{ "verificationId": input.verificationId, "verificationCode": input.verificationCode }}'
```

### extensionMethod frontend:firebase.auth.deleteUser
An extension method on the frontend, called as `firebase.auth.deleteUser`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.36.action:
```yaml
kind: call
call: firebase.auth.deleteUser
input: ${void}
```

### extensionMethod frontend:firebase.auth.reload
An extension method on the frontend, called as `firebase.auth.reload`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.34.action:
```yaml
kind: call
call: firebase.auth.reload
input: ${void}
```

### extensionMethod frontend:firebase.auth.getIdToken
An extension method on the frontend, called as `firebase.auth.getIdToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ forceRefresh?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ token: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.21.action:
```yaml
kind: call
call: firebase.auth.getIdToken
input: '${{ "forceRefresh": true }}'
result: tokenResult
```

### extensionMethod frontend:firebase.auth.getIdTokenResult
An extension method on the frontend, called as `firebase.auth.getIdTokenResult`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ forceRefresh?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ token: string; claims: {  }; expirationTime: string; issuedAtTime: string; signInProvider?: string; authTime: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.22.action:
```yaml
kind: call
call: firebase.auth.getIdTokenResult
input: '${{ "forceRefresh": false }}'
result: tokenDetails
```

### extensionMethod frontend:firebase.auth.revokeAccessToken
An extension method on the frontend, called as `firebase.auth.revokeAccessToken`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ token: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.45.action:
```yaml
kind: call
call: firebase.auth.revokeAccessToken
input: '${{ "token": input.appleAccessToken }}'
```

### extensionMethod frontend:firebase.auth.setPersistence
An extension method on the frontend, called as `firebase.auth.setPersistence`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ persistence: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.4.action:
```yaml
kind: call
call: firebase.auth.setPersistence
input: '${{ "persistence": "session" }}'
```

### extensionMethod frontend:firebase.auth.currentUserInstance
An extension method on the frontend, called as `firebase.auth.currentUserInstance`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ kind: string; value?: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.6.action:
```yaml
kind: call
call: firebase.auth.currentUserInstance
input: ${void}
result: guestUser
```

### extensionMethod frontend:firebase.auth.updateCurrentUser
An extension method on the frontend, called as `firebase.auth.updateCurrentUser`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ user: { kind: string; value?: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.35.action:
```yaml
kind: call
call: firebase.auth.updateCurrentUser
input: '${{ "user": guestUser }}'
```

### extensionMethod frontend:firebase.auth.multiFactor
An extension method on the frontend, called as `firebase.auth.multiFactor`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ enrolledFactors?: { uid: string; displayName?: string; factorId: string; enrollmentTime: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.23.action:
```yaml
kind: call
call: firebase.auth.multiFactor
input: ${void}
result: enrolledFactors
```

### extensionMethod frontend:firebase.auth.getMultiFactorResolver
An extension method on the frontend, called as `firebase.auth.getMultiFactorResolver`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ error: { kind: string; value: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ hints?: { uid: string; displayName?: string; factorId: string; enrollmentTime: string }[]; session?: { kind: string; value: {…} } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.17.action:
```yaml
kind: call
call: firebase.auth.getMultiFactorResolver
input: '${{ "error": input.multiFactorError }}'
result: resolver
```

### extensionMethod frontend:firebase.auth.getRedirectResult
An extension method on the frontend, called as `firebase.auth.getRedirectResult`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; displayName?: string; photoURL?: string; emailVerified: boolean; isAnonymous: boolean; phoneNumber?: string; providerId?: string; operationType: string; additionalUserInfo?: { isNewUser: boolean; providerId?: string; profile?: {  }; username?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.14.action:
```yaml
kind: call
call: firebase.auth.getRedirectResult
input: ${void}
result: redirectUser
```

### extensionMethod frontend:firebase.auth.validatePassword
An extension method on the frontend, called as `firebase.auth.validatePassword`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ password: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ isValid: boolean; meetsMinPasswordLength?: boolean; meetsMaxPasswordLength?: boolean; containsLowercaseLetter?: boolean; containsUppercaseLetter?: boolean; containsNumericCharacter?: boolean; containsNonAlphanumericCharacter?: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.5.action:
```yaml
kind: call
call: firebase.auth.validatePassword
input: '${{ "password": input.password }}'
result: passwordStatus
```

### extensionMethod frontend:firebase.auth.getAuth
An extension method on the frontend, called as `firebase.auth.getAuth`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ currentUser?: { uid?: string; email?: string; displayName?: string; photoURL?: string; emailVerified?: boolean; isAnonymous?: boolean; phoneNumber?: string; providerId?: string; tenantId?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.0.action:
```yaml
kind: call
call: firebase.auth.getAuth
input: ${void}
result: authState
```

### extensionMethod frontend:firebase.auth.connectAuthEmulator
An extension method on the frontend, called as `firebase.auth.connectAuthEmulator`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ url: string; disableWarnings?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.1.action:
```yaml
kind: call
call: firebase.auth.connectAuthEmulator
input: '${{ "url": "http://127.0.0.1:9099" }}'
```

### extensionMethod frontend:firebase.auth.useDeviceLanguage
An extension method on the frontend, called as `firebase.auth.useDeviceLanguage`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAuth.steps.2.action:
```yaml
kind: call
call: firebase.auth.useDeviceLanguage
input: ${void}
```

### extensionMethod frontend:firebase.auth.initializeRecaptchaConfig
An extension method on the frontend, called as `firebase.auth.initializeRecaptchaConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAuth.steps.3.action:
```yaml
kind: call
call: firebase.auth.initializeRecaptchaConfig
input: ${void}
```

### extensionMethod frontend:firebase.database.get
An extension method on the frontend, called as `firebase.database.get`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean; key?: string; val?: ValueType; numChildren?: integer; hasChildren?: boolean }"}
Generic ValueType: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/KctZmFs-d6J2SIwSt1-4D.yaml at ExistsAbTestVariant.steps.1.action:
```yaml
kind: call
call: firebase.database.get
input: '${{ "path": key }}'
result: snap
```

### extensionMethod frontend:firebase.database.set
An extension method on the frontend, called as `firebase.database.set`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; value: {…}; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/KctZmFs-d6J2SIwSt1-4D.yaml at StoreAbTestVariantForLanguage.steps.1.action:
```yaml
kind: call
call: firebase.database.set
input: '${{ "path": key, "value": input.screens }}'
```

### extensionMethod frontend:firebase.database.update
An extension method on the frontend, called as `firebase.database.update`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; values: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.8.action:
```yaml
kind: call
call: firebase.database.update
input: '${{ "path": roomRef.path, "values": { "messageCount": plusOne.value } }}'
```

### extensionMethod frontend:firebase.database.remove
An extension method on the frontend, called as `firebase.database.remove`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/KctZmFs-d6J2SIwSt1-4D.yaml at FlushAbTestConfig.steps.1.action:
```yaml
kind: call
call: firebase.database.remove
input: '${{ "path": key }}'
```

### extensionMethod frontend:firebase.database.push
An extension method on the frontend, called as `firebase.database.push`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; value?: {…}; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ key?: string; path: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDatabase.steps.3.action:
```yaml
kind: call
call: firebase.database.push
input: '${{ "path": "messages/" + input.roomId, "value": { "authorId": input.uid, "body": "Welcome!" } }}'
result: pushedMessage
```

### extensionMethod frontend:firebase.database.setPriority
An extension method on the frontend, called as `firebase.database.setPriority`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; priority: string | number; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.10.action:
```yaml
kind: call
call: firebase.database.setPriority
input: '${{ "path": roomRef.path, "priority": "a-pinned" }}'
```

### extensionMethod frontend:firebase.database.setWithPriority
An extension method on the frontend, called as `firebase.database.setWithPriority`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; value: {…}; priority: string | number; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.11.action:
```yaml
kind: call
call: firebase.database.setWithPriority
input: >-
  ${{ "path": "rooms/announcements", "value": { "title": "Announcements" }, "priority": "a-pinned"
  }}
```

### extensionMethod frontend:firebase.database.query
An extension method on the frontend, called as `firebase.database.query`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; orderByChild?: string; orderByKey?: boolean; orderByValue?: boolean; orderByPriority?: boolean; limitToFirst?: integer; limitToLast?: integer; startAt?: string | number | boolean; startAfter?: string | number | boolean; endAt?: string | number | boolean; endBefore?: string | number | boolean; equalTo?: string | number | boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean; key?: string; val?: {…}; numChildren?: integer; hasChildren?: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDatabase.steps.4.action:
```yaml
kind: call
call: firebase.database.query
input: '${{ "path": "rooms", "orderByChild": "title", "limitToFirst": 20 }}'
result: roomPage
```

### extensionMethod frontend:firebase.database.runTransaction
An extension method on the frontend, called as `firebase.database.runTransaction`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; body: string; ctxName?: string; payload?: {…}; applyLocally?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ committed: boolean; snapshot: { exists?: boolean; key?: string; val?: T } }"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.15.action:
```yaml
kind: call
call: firebase.database.runTransaction
input: >-
  ${{ "path": "visits/" + input.roomId, "body": "#/FirebaseClientCountVisitTx", "ctxName": "ctx",
  "payload": ctx.currentData }}
result: visits
```

### extensionMethod frontend:firebase.database.onDisconnect
An extension method on the frontend, called as `firebase.database.onDisconnect`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; action: string; value?: {…}; values?: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.14.action:
```yaml
kind: call
call: firebase.database.onDisconnect
input: '${{ "path": "presence/" + input.uid, "action": "set", "value": { "online": false } }}'
```

### extensionMethod frontend:firebase.database.serverTimestamp
An extension method on the frontend, called as `firebase.database.serverTimestamp`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.5.action:
```yaml
kind: call
call: firebase.database.serverTimestamp
input: ${void}
result: now
```

### extensionMethod frontend:firebase.database.increment
An extension method on the frontend, called as `firebase.database.increment`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ delta: number; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.7.action:
```yaml
kind: call
call: firebase.database.increment
input: '${{ "delta": 1 }}'
result: plusOne
```

### extensionMethod frontend:firebase.database.ref
An extension method on the frontend, called as `firebase.database.ref`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ key?: string; path: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.0.action:
```yaml
kind: call
call: firebase.database.ref
input: '${{ "path": "rooms" }}'
result: roomsRef
```

### extensionMethod frontend:firebase.database.refFromURL
An extension method on the frontend, called as `firebase.database.refFromURL`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ url: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ key?: string; path: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.2.action:
```yaml
kind: call
call: firebase.database.refFromURL
input: '${{ "url": "https://example-default-rtdb.firebaseio.com/rooms/" + input.roomId }}'
result: roomUrlRef
```

### extensionMethod frontend:firebase.database.child
An extension method on the frontend, called as `firebase.database.child`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; childPath: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ key?: string; path: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.1.action:
```yaml
kind: call
call: firebase.database.child
input: '${{ "path": roomsRef.path, "childPath": input.roomId }}'
result: roomRef
```

### extensionMethod frontend:firebase.database.goOnline
An extension method on the frontend, called as `firebase.database.goOnline`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.18.action:
```yaml
kind: call
call: firebase.database.goOnline
input: ${void}
```

### extensionMethod frontend:firebase.database.goOffline
An extension method on the frontend, called as `firebase.database.goOffline`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientDatabase.steps.17.action:
```yaml
kind: call
call: firebase.database.goOffline
input: ${void}
```

### extensionMethod frontend:firebase.database.enableLogging
An extension method on the frontend, called as `firebase.database.enableLogging`.

#### Facts
Languages: TypeScript, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ enabled: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-ios.yaml at FirebaseClientDatabase.steps.19.action:
```yaml
kind: call
call: firebase.database.enableLogging
input: '${{ "enabled": true }}'
```

### extensionMethod frontend:firebase.database.callConnector
An extension method on the frontend, called as `firebase.database.callConnector`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-admin-typescript.yaml at steps.1.action:
```yaml
kind: call
call: firebase.database.callConnector
input: >-
  ${{ "operation": "dsl-database-connector-rtdb.yaml#/GetPresence", "args": { "uid":
  input.presenceUid } }}
result: connectorPresence
```

### extensionMethod frontend:firebase.storage.uploadBytes
An extension method on the frontend, called as `firebase.storage.uploadBytes`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: string; metadata?: { cacheControl?: string; contentDisposition?: string; contentEncoding?: string; contentLanguage?: string; contentType?: string; customMetadata?: object; md5Hash?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ bucket?: string; fullPath?: string; name?: string; size: integer; contentType?: string; contentEncoding?: string; contentDisposition?: string; contentLanguage?: string; cacheControl?: string; customMetadata?: object; generation?: string; metageneration?: string; timeCreated?: string; updated?: string; md5Hash?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.0.action:
```yaml
kind: call
call: firebase.storage.uploadBytes
input: >-
  ${{ "path": input.storagePath, "data": input.fileData, "metadata": { "contentType": "image/png" }
  }}
result: uploaded
```

### extensionMethod frontend:firebase.storage.uploadBytesResumable
An extension method on the frontend, called as `firebase.storage.uploadBytesResumable`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: string; metadata?: { cacheControl?: string; contentDisposition?: string; contentEncoding?: string; contentLanguage?: string; contentType?: string; customMetadata?: object; md5Hash?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ kind: string; value: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.1.action:
```yaml
kind: call
call: firebase.storage.uploadBytesResumable
input: '${{ "path": "uploads/" + input.uid + "/video.mp4", "data": input.fileData }}'
result: uploadTask
```

### extensionMethod frontend:firebase.storage.uploadString
An extension method on the frontend, called as `firebase.storage.uploadString`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; value: string; format?: string; metadata?: { cacheControl?: string; contentDisposition?: string; contentEncoding?: string; contentLanguage?: string; contentType?: string; customMetadata?: object; md5Hash?: string }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ bucket?: string; fullPath?: string; name?: string; size: integer; contentType?: string; contentEncoding?: string; contentDisposition?: string; contentLanguage?: string; cacheControl?: string; customMetadata?: object; generation?: string; metageneration?: string; timeCreated?: string; updated?: string; md5Hash?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.2.action:
```yaml
kind: call
call: firebase.storage.uploadString
input: >-
  ${{ "path": "notes/" + input.uid + "/today.txt", "value": "Buy milk", "format": "raw", "metadata":
  { "contentType": "text/plain" } }}
result: uploadedNote
```

### extensionMethod frontend:firebase.storage.getBytes
An extension method on the frontend, called as `firebase.storage.getBytes`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; maxDownloadSizeBytes?: integer; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/frontend/android-builder-service/LVAG0KZSU8jDzhTHvEOj0.yaml at GetExampleOnboardings.steps.0.action:
```yaml
kind: call
call: firebase.storage.getBytes
input: '${{ "path": "examples/" + input.file }}'
result: bytesResult
```

### extensionMethod frontend:firebase.storage.getBlob
An extension method on the frontend, called as `firebase.storage.getBlob`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; maxDownloadSizeBytes?: integer; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.4.action:
```yaml
kind: call
call: firebase.storage.getBlob
input: '${{ "path": input.storagePath }}'
result: blob
```

### extensionMethod frontend:firebase.storage.getStream
An extension method on the frontend, called as `firebase.storage.getStream`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; maxDownloadSizeBytes?: integer; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.5.action:
```yaml
kind: call
call: firebase.storage.getStream
input: '${{ "path": "uploads/" + input.uid + "/video.mp4" }}'
result: stream
```

### extensionMethod frontend:firebase.storage.getDownloadURL
An extension method on the frontend, called as `firebase.storage.getDownloadURL`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.6.action:
```yaml
kind: call
call: firebase.storage.getDownloadURL
input: '${{ "path": input.storagePath }}'
result: fileUrl
```

### extensionMethod frontend:firebase.storage.deleteObject
An extension method on the frontend, called as `firebase.storage.deleteObject`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.11.action:
```yaml
kind: call
call: firebase.storage.deleteObject
input: '${{ "path": "notes/" + input.uid + "/today.txt" }}'
```

### extensionMethod frontend:firebase.storage.getMetadata
An extension method on the frontend, called as `firebase.storage.getMetadata`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ bucket?: string; fullPath?: string; name?: string; size: integer; contentType?: string; contentEncoding?: string; contentDisposition?: string; contentLanguage?: string; cacheControl?: string; customMetadata?: object; generation?: string; metageneration?: string; timeCreated?: string; updated?: string; md5Hash?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.7.action:
```yaml
kind: call
call: firebase.storage.getMetadata
input: '${{ "path": input.storagePath }}'
result: metadata
```

### extensionMethod frontend:firebase.storage.updateMetadata
An extension method on the frontend, called as `firebase.storage.updateMetadata`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; metadata: { cacheControl?: string; contentDisposition?: string; contentEncoding?: string; contentLanguage?: string; contentType?: string; customMetadata?: object }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ bucket?: string; fullPath?: string; name?: string; size: integer; contentType?: string; contentEncoding?: string; contentDisposition?: string; contentLanguage?: string; cacheControl?: string; customMetadata?: object; generation?: string; metageneration?: string; timeCreated?: string; updated?: string; md5Hash?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.8.action:
```yaml
kind: call
call: firebase.storage.updateMetadata
input: '${{ "path": input.storagePath, "metadata": { "cacheControl": "public, max-age=3600" } }}'
result: updatedMetadata
```

### extensionMethod frontend:firebase.storage.list
An extension method on the frontend, called as `firebase.storage.list`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; maxResults?: integer; pageToken?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ items: string[]; prefixes: string[]; nextPageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.9.action:
```yaml
kind: call
call: firebase.storage.list
input: '${{ "path": "uploads/" + input.uid, "maxResults": 25 }}'
result: page
```

### extensionMethod frontend:firebase.storage.listAll
An extension method on the frontend, called as `firebase.storage.listAll`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ items: string[]; prefixes: string[]; nextPageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientStorage.steps.10.action:
```yaml
kind: call
call: firebase.storage.listAll
input: '${{ "path": "notes/" + input.uid }}'
result: allNotes
```

### extensionMethod frontend:firebase.messaging.register
An extension method on the frontend, called as `firebase.messaging.register`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ vapidKey?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientMessaging.steps.0.action:
```yaml
kind: call
call: firebase.messaging.register
input: ${void}
```

### extensionMethod frontend:firebase.messaging.unregister
An extension method on the frontend, called as `firebase.messaging.unregister`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientMessaging.steps.1.action:
```yaml
kind: call
call: firebase.messaging.unregister
input: ${void}
```

### extensionMethod frontend:firebase.messaging.isSupported
An extension method on the frontend, called as `firebase.messaging.isSupported`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ supported: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientMessaging.steps.0.action:
```yaml
kind: call
call: firebase.messaging.isSupported
input: ${void}
result: messagingSupport
```

### extensionMethod frontend:firebase.messaging.getMessaging
An extension method on the frontend, called as `firebase.messaging.getMessaging`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientMessaging.steps.1.action:
```yaml
kind: call
call: firebase.messaging.getMessaging
input: ${void}
```

### extensionMethod frontend:firebase.functions.httpsCallable
An extension method on the frontend, called as `firebase.functions.httpsCallable`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; data?: {…}; timeout?: integer; limitedUseAppCheckTokens?: boolean; region?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFunctions.steps.2.action:
```yaml
kind: call
call: firebase.functions.httpsCallable
input: '${{ "name": "processOrder", "data": { "orderId": "123" } }}'
result: fnResult
```

### extensionMethod frontend:firebase.functions.httpsCallableFromURL
An extension method on the frontend, called as `firebase.functions.httpsCallableFromURL`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ url: string; data?: {…}; timeout?: integer; limitedUseAppCheckTokens?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFunctions.steps.3.action:
```yaml
kind: call
call: firebase.functions.httpsCallableFromURL
input: >-
  ${{ "url": "https://europe-west1-example.cloudfunctions.net/processOrder", "data": { "orderId":
  "123" }, "timeout": 10000 }}
result: urlResult
```

### extensionMethod frontend:firebase.functions.getFunctions
An extension method on the frontend, called as `firebase.functions.getFunctions`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ regionOrCustomDomain?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFunctions.steps.0.action:
```yaml
kind: call
call: firebase.functions.getFunctions
input: '${{ "regionOrCustomDomain": "europe-west1" }}'
```

### extensionMethod frontend:firebase.functions.connectFunctionsEmulator
An extension method on the frontend, called as `firebase.functions.connectFunctionsEmulator`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ host: string; port: integer; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientFunctions.steps.1.action:
```yaml
kind: call
call: firebase.functions.connectFunctionsEmulator
input: '${{ "host": "127.0.0.1", "port": 5001 }}'
```

### extensionMethod frontend:firebase.appCheck.initializeAppCheck
An extension method on the frontend, called as `firebase.appCheck.initializeAppCheck`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ provider: string; siteKey?: string; isTokenAutoRefreshEnabled?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ kind: string; value: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAppCheck.steps.0.action:
```yaml
kind: call
call: firebase.appCheck.initializeAppCheck
input: '${{ "provider": "recaptcha-v3", "isTokenAutoRefreshEnabled": false }}'
result: appCheckInstance
```

### extensionMethod frontend:firebase.appCheck.getToken
An extension method on the frontend, called as `firebase.appCheck.getToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ appCheck: {…}; forceRefresh?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ token: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAppCheck.steps.1.action:
```yaml
kind: call
call: firebase.appCheck.getToken
input: '${{ "appCheck": appCheckInstance, "forceRefresh": false }}'
result: appCheckToken
```

### extensionMethod frontend:firebase.appCheck.getLimitedUseToken
An extension method on the frontend, called as `firebase.appCheck.getLimitedUseToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ appCheck: {…}; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ token: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAppCheck.steps.2.action:
```yaml
kind: call
call: firebase.appCheck.getLimitedUseToken
input: '${{ "appCheck": appCheckInstance }}'
result: limitedToken
```

### extensionMethod frontend:firebase.appCheck.setTokenAutoRefreshEnabled
An extension method on the frontend, called as `firebase.appCheck.setTokenAutoRefreshEnabled`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ appCheck: {…}; isTokenAutoRefreshEnabled: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAppCheck.steps.3.action:
```yaml
kind: call
call: firebase.appCheck.setTokenAutoRefreshEnabled
input: '${{ "appCheck": appCheckInstance, "isTokenAutoRefreshEnabled": true }}'
```

### extensionMethod frontend:firebase.remoteConfig.fetchConfig
An extension method on the frontend, called as `firebase.remoteConfig.fetchConfig`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.1.action:
```yaml
kind: call
call: firebase.remoteConfig.fetchConfig
input: ${void}
```

### extensionMethod frontend:firebase.remoteConfig.fetchAndActivate
An extension method on the frontend, called as `firebase.remoteConfig.fetchAndActivate`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ activated: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.3.action:
```yaml
kind: call
call: firebase.remoteConfig.fetchAndActivate
input: ${void}
result: rcResult
```

### extensionMethod frontend:firebase.remoteConfig.activate
An extension method on the frontend, called as `firebase.remoteConfig.activate`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ activated: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.2.action:
```yaml
kind: call
call: firebase.remoteConfig.activate
input: ${void}
result: activation
```

### extensionMethod frontend:firebase.remoteConfig.ensureInitialized
An extension method on the frontend, called as `firebase.remoteConfig.ensureInitialized`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.0.action:
```yaml
kind: call
call: firebase.remoteConfig.ensureInitialized
input: ${void}
```

### extensionMethod frontend:firebase.remoteConfig.getValue
An extension method on the frontend, called as `firebase.remoteConfig.getValue`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ key: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ asString: string; asNumber?: number; asBoolean?: boolean; source: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.4.action:
```yaml
kind: call
call: firebase.remoteConfig.getValue
input: '${{ "key": "welcome_message" }}'
result: welcomeValue
```

### extensionMethod frontend:firebase.remoteConfig.getString
An extension method on the frontend, called as `firebase.remoteConfig.getString`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ key: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.5.action:
```yaml
kind: call
call: firebase.remoteConfig.getString
input: '${{ "key": "welcome_message" }}'
result: welcomeMessage
```

### extensionMethod frontend:firebase.remoteConfig.getNumber
An extension method on the frontend, called as `firebase.remoteConfig.getNumber`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ key: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value: number }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.6.action:
```yaml
kind: call
call: firebase.remoteConfig.getNumber
input: '${{ "key": "max_upload_mb" }}'
result: maxUpload
```

### extensionMethod frontend:firebase.remoteConfig.getBoolean
An extension method on the frontend, called as `firebase.remoteConfig.getBoolean`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ key: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.7.action:
```yaml
kind: call
call: firebase.remoteConfig.getBoolean
input: '${{ "key": "checkout_v2_enabled" }}'
result: checkoutV2
```

### extensionMethod frontend:firebase.remoteConfig.getAll
An extension method on the frontend, called as `firebase.remoteConfig.getAll`.

#### Facts
Languages: TypeScript, Kotlin.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ values: object }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientRemoteConfig.steps.8.action:
```yaml
kind: call
call: firebase.remoteConfig.getAll
input: ${void}
result: allParameters
```

### extensionMethod frontend:firebase.remoteConfig.setCustomSignals
An extension method on the frontend, called as `firebase.remoteConfig.setCustomSignals`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ customSignals: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientRemoteConfig.steps.3.action:
```yaml
kind: call
call: firebase.remoteConfig.setCustomSignals
input: '${{ "customSignals": { "plan": "pro" } }}'
```

### extensionMethod frontend:firebase.remoteConfig.getRemoteConfig
An extension method on the frontend, called as `firebase.remoteConfig.getRemoteConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientRemoteConfig.steps.1.action:
```yaml
kind: call
call: firebase.remoteConfig.getRemoteConfig
input: ${void}
```

### extensionMethod frontend:firebase.remoteConfig.setLogLevel
An extension method on the frontend, called as `firebase.remoteConfig.setLogLevel`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ logLevel: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientRemoteConfig.steps.2.action:
```yaml
kind: call
call: firebase.remoteConfig.setLogLevel
input: '${{ "logLevel": "error" }}'
```

### extensionMethod frontend:firebase.remoteConfig.isSupported
An extension method on the frontend, called as `firebase.remoteConfig.isSupported`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ supported: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientRemoteConfig.steps.0.action:
```yaml
kind: call
call: firebase.remoteConfig.isSupported
input: ${void}
result: remoteConfigSupport
```

### extensionMethod frontend:firebase.analytics.logEvent
An extension method on the frontend, called as `firebase.analytics.logEvent`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ eventName: string; eventParams?: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAnalytics.steps.6.action:
```yaml
kind: call
call: firebase.analytics.logEvent
input: '${{ "eventName": "page_view", "eventParams": { "page_title": "Home" } }}'
```

### extensionMethod frontend:firebase.analytics.setUserId
An extension method on the frontend, called as `firebase.analytics.setUserId`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAnalytics.steps.2.action:
```yaml
kind: call
call: firebase.analytics.setUserId
input: '${{ "id": input.uid }}'
```

### extensionMethod frontend:firebase.analytics.setUserProperties
An extension method on the frontend, called as `firebase.analytics.setUserProperties`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ properties: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAnalytics.steps.3.action:
```yaml
kind: call
call: firebase.analytics.setUserProperties
input: '${{ "properties": { "plan": "pro", "favorite_category": "books" } }}'
```

### extensionMethod frontend:firebase.analytics.setConsent
An extension method on the frontend, called as `firebase.analytics.setConsent`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ adPersonalization?: string; adStorage?: string; adUserData?: string; analyticsStorage?: string; functionalityStorage?: string; personalizationStorage?: string; securityStorage?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAnalytics.steps.0.action:
```yaml
kind: call
call: firebase.analytics.setConsent
input: >-
  ${{ "analyticsStorage": "granted", "adStorage": "denied", "adUserData": "denied",
  "adPersonalization": "denied" }}
```

### extensionMethod frontend:firebase.analytics.setDefaultEventParameters
An extension method on the frontend, called as `firebase.analytics.setDefaultEventParameters`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ customParams: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAnalytics.steps.4.action:
```yaml
kind: call
call: firebase.analytics.setDefaultEventParameters
input: '${{ "customParams": { "app_flavor": "store" } }}'
```

### extensionMethod frontend:firebase.analytics.setAnalyticsCollectionEnabled
An extension method on the frontend, called as `firebase.analytics.setAnalyticsCollectionEnabled`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ enabled: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientAnalytics.steps.1.action:
```yaml
kind: call
call: firebase.analytics.setAnalyticsCollectionEnabled
input: '${{ "enabled": true }}'
```

### extensionMethod frontend:firebase.analytics.settings
An extension method on the frontend, called as `firebase.analytics.settings`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ gtagName?: string; dataLayerName?: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAnalytics.steps.1.action:
```yaml
kind: call
call: firebase.analytics.settings
input: '${{ "dataLayerName": "appDataLayer" }}'
```

### extensionMethod frontend:firebase.analytics.getGoogleAnalyticsClientId
An extension method on the frontend, called as `firebase.analytics.getGoogleAnalyticsClientId`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ clientId: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAnalytics.steps.11.action:
```yaml
kind: call
call: firebase.analytics.getGoogleAnalyticsClientId
input: ${void}
result: analyticsClient
```

### extensionMethod frontend:firebase.analytics.getAnalytics
An extension method on the frontend, called as `firebase.analytics.getAnalytics`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAnalytics.steps.3.action:
```yaml
kind: call
call: firebase.analytics.getAnalytics
input: ${void}
```

### extensionMethod frontend:firebase.analytics.initializeAnalytics
An extension method on the frontend, called as `firebase.analytics.initializeAnalytics`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ gtagConfig?: {  }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAnalytics.steps.2.action:
```yaml
kind: call
call: firebase.analytics.initializeAnalytics
input: '${{ "gtagConfig": { "send_page_view": false } }}'
```

### extensionMethod frontend:firebase.analytics.isSupported
An extension method on the frontend, called as `firebase.analytics.isSupported`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ supported: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientAnalytics.steps.0.action:
```yaml
kind: call
call: firebase.analytics.isSupported
input: ${void}
result: analyticsSupport
```

### extensionMethod frontend:firebase.performance.getPerformance
An extension method on the frontend, called as `firebase.performance.getPerformance`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientPerformance.steps.1.action:
```yaml
kind: call
call: firebase.performance.getPerformance
input: ${void}
```

### extensionMethod frontend:firebase.performance.initializePerformance
An extension method on the frontend, called as `firebase.performance.initializePerformance`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ dataCollectionEnabled?: boolean; instrumentationEnabled?: boolean; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientPerformance.steps.0.action:
```yaml
kind: call
call: firebase.performance.initializePerformance
input: '${{ "dataCollectionEnabled": true, "instrumentationEnabled": true }}'
```

### extensionMethod frontend:firebase.performance.traceStart
An extension method on the frontend, called as `firebase.performance.traceStart`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ kind: string; value?: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.0.action:
```yaml
kind: call
call: firebase.performance.traceStart
input: '${{ "name": "checkout" }}'
result: perfTrace
```

### extensionMethod frontend:firebase.performance.traceStop
An extension method on the frontend, called as `firebase.performance.traceStop`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.8.action:
```yaml
kind: call
call: firebase.performance.traceStop
input: '${{ "trace": perfTrace }}'
```

### extensionMethod frontend:firebase.performance.traceRecord
An extension method on the frontend, called as `firebase.performance.traceRecord`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ traceName: string; startTime: number; duration: number; metrics?: object; attributes?: object; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientPerformance.steps.11.action:
```yaml
kind: call
call: firebase.performance.traceRecord
input: >-
  ${{ "traceName": "image_decode", "startTime": 1767225600000, "duration": 250, "metrics": {
  "bytes": 52000 } }}
```

### extensionMethod frontend:firebase.performance.traceIncrementMetric
An extension method on the frontend, called as `firebase.performance.traceIncrementMetric`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; metricName: string; num?: integer; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.5.action:
```yaml
kind: call
call: firebase.performance.traceIncrementMetric
input: '${{ "trace": perfTrace, "metricName": "items", "num": 3 }}'
```

### extensionMethod frontend:firebase.performance.tracePutMetric
An extension method on the frontend, called as `firebase.performance.tracePutMetric`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; metricName: string; num: integer; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.6.action:
```yaml
kind: call
call: firebase.performance.tracePutMetric
input: '${{ "trace": perfTrace, "metricName": "retries", "num": 0 }}'
```

### extensionMethod frontend:firebase.performance.traceGetMetric
An extension method on the frontend, called as `firebase.performance.traceGetMetric`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; metricName: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.7.action:
```yaml
kind: call
call: firebase.performance.traceGetMetric
input: '${{ "trace": perfTrace, "metricName": "items" }}'
result: itemCount
```

### extensionMethod frontend:firebase.performance.tracePutAttribute
An extension method on the frontend, called as `firebase.performance.tracePutAttribute`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; attr: string; value: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.1.action:
```yaml
kind: call
call: firebase.performance.tracePutAttribute
input: '${{ "trace": perfTrace, "attr": "payment_method", "value": "card" }}'
```

### extensionMethod frontend:firebase.performance.traceGetAttribute
An extension method on the frontend, called as `firebase.performance.traceGetAttribute`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; attr: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ value?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.2.action:
```yaml
kind: call
call: firebase.performance.traceGetAttribute
input: '${{ "trace": perfTrace, "attr": "payment_method" }}'
result: paymentMethod
```

### extensionMethod frontend:firebase.performance.traceRemoveAttribute
An extension method on the frontend, called as `firebase.performance.traceRemoveAttribute`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; attr: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.4.action:
```yaml
kind: call
call: firebase.performance.traceRemoveAttribute
input: '${{ "trace": perfTrace, "attr": "payment_method" }}'
```

### extensionMethod frontend:firebase.performance.traceGetAttributes
An extension method on the frontend, called as `firebase.performance.traceGetAttributes`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ trace: { kind: string; value?: {…} }; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ attributes: object }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-android.yaml at FirebaseClientPerformance.steps.3.action:
```yaml
kind: call
call: firebase.performance.traceGetAttributes
input: '${{ "trace": perfTrace }}'
result: traceAttributes
```

### extensionMethod frontend:firebase.dataConnect.getDataConnect
An extension method on the frontend, called as `firebase.dataConnect.getDataConnect`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.0.action:
```yaml
kind: call
call: firebase.dataConnect.getDataConnect
input: '${{ "connector": "default", "location": "us-central1", "service": "app" }}'
```

### extensionMethod frontend:firebase.dataConnect.connectDataConnectEmulator
An extension method on the frontend, called as `firebase.dataConnect.connectDataConnectEmulator`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ host: string; port?: integer; sslEnabled?: boolean; connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.1.action:
```yaml
kind: call
call: firebase.dataConnect.connectDataConnectEmulator
input: >-
  ${{ "host": "127.0.0.1", "port": 9399, "sslEnabled": false, "connector": "default", "location":
  "us-central1", "service": "app" }}
```

### extensionMethod frontend:firebase.dataConnect.queryRef
An extension method on the frontend, called as `firebase.dataConnect.queryRef`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ queryName: string; variables?: {  }; connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; refType: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.3.action:
```yaml
kind: call
call: firebase.dataConnect.queryRef
input: >-
  ${{ "queryName": "listUsers", "variables": { "limit": 10 }, "connector": "default", "location":
  "us-central1", "service": "app" }}
result: dcRef
```

### extensionMethod frontend:firebase.dataConnect.mutationRef
An extension method on the frontend, called as `firebase.dataConnect.mutationRef`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ mutationName: string; variables?: {  }; connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; refType: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.4.action:
```yaml
kind: call
call: firebase.dataConnect.mutationRef
input: >-
  ${{ "mutationName": "archiveProject", "variables": { "slug": "demo" }, "connector": "default",
  "location": "us-central1", "service": "app" }}
result: mutationRef
```

### extensionMethod frontend:firebase.dataConnect.executeQuery
An extension method on the frontend, called as `firebase.dataConnect.executeQuery`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ queryName: string; variables?: {  }; connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  }; source: string; fetchTime: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.5.action:
```yaml
kind: call
call: firebase.dataConnect.executeQuery
input: >-
  ${{ "queryName": "listUsers", "variables": { "limit": 10 }, "connector": "default", "location":
  "us-central1", "service": "app" }}
result: users
```

### extensionMethod frontend:firebase.dataConnect.executeMutation
An extension method on the frontend, called as `firebase.dataConnect.executeMutation`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ mutationName: string; variables?: {  }; connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  }; source: string; fetchTime: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.6.action:
```yaml
kind: call
call: firebase.dataConnect.executeMutation
input: >-
  ${{ "mutationName": "archiveProject", "variables": { "slug": "demo" }, "connector": "default",
  "location": "us-central1", "service": "app" }}
result: archived
```

### extensionMethod frontend:firebase.dataConnect.terminate
An extension method on the frontend, called as `firebase.dataConnect.terminate`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connector: string; location: string; service: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.7.action:
```yaml
kind: call
call: firebase.dataConnect.terminate
input: '${{ "connector": "default", "location": "us-central1", "service": "app" }}'
```

### extensionMethod frontend:firebase.dataConnect.setLogLevel
An extension method on the frontend, called as `firebase.dataConnect.setLogLevel`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ logLevel: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-client-web.yaml at FirebaseClientDataConnect.steps.2.action:
```yaml
kind: call
call: firebase.dataConnect.setLogLevel
input: '${{ "logLevel": "error" }}'
```

### extensionMethod frontend:firebase.dataConnect.callConnector
An extension method on the frontend, called as `firebase.dataConnect.callConnector`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; location: string; config?: { apiKey?: string; authDomain?: string; databaseURL?: string; projectId?: string; storageBucket?: string; messagingSenderId?: string; appId?: string; measurementId?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-admin-typescript.yaml at steps.2.action:
```yaml
kind: call
call: firebase.dataConnect.callConnector
input: >-
  ${{ "operation": "dsl-database-connector-data-connect.yaml#/GetProject", "location":
  "us-central1", "args": { "projectId": input.projectId } }}
result: connectorProject
```
