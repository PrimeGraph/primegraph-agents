---
name: knowledge-every-method-of-the-firebase-admin-sdk-i-e1f957de
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every method of the Firebase Admin SDK in TypeScript

### extensionMethod backend:firebase.appCheck.createToken
An extension method on the backend, called as `firebase.appCheck.createToken`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; options?: { ttlMillis?: integer }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ token: string; ttlMillis: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAppCheck.steps.1.action:
```yaml
kind: call
call: firebase.appCheck.createToken
input: '${{ "appId": input.appId, "options": { "ttlMillis": 3600000 } }}'
result: minted
```

### extensionMethod backend:firebase.appCheck.verifyToken
An extension method on the backend, called as `firebase.appCheck.verifyToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ appCheckToken: string; options?: { consume?: boolean }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ appId: string; token: { iss: string; sub: string; aud: string[]; exp: integer; iat: integer; appId: string }; alreadyConsumed?: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAppCheck.steps.0.action:
```yaml
kind: call
call: firebase.appCheck.verifyToken
input: '${{ "appCheckToken": input.appCheckToken, "options": { "consume": true } }}'
result: verified
```

### extensionMethod backend:firebase.auth.createUser
An extension method on the backend, called as `firebase.auth.createUser`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid?: string; email?: string; emailVerified?: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; password?: string; disabled?: boolean; multiFactor?: { enrolledFactors: { displayName?: string; factorId: string; phoneNumber: string }[] }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.0.action:
```yaml
kind: call
call: firebase.auth.createUser
input: >-
  ${{ "email": input.email, "password": input.password, "displayName": "New member",
  "emailVerified": false }}
result: newUser
```

### extensionMethod backend:firebase.auth.getUser
An extension method on the backend, called as `firebase.auth.getUser`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/JrLjuL1nw9iAMADbdLFXz.yaml at EnqueueExportOOStreamEvents.steps.5.action:
```yaml
kind: call
call: firebase.auth.getUser
input: '${{ "uid": input.uid }}'
result: user
```

### extensionMethod backend:firebase.auth.getUserByEmail
An extension method on the backend, called as `firebase.auth.getUserByEmail`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.2.action:
```yaml
kind: call
call: firebase.auth.getUserByEmail
input: '${{ "email": input.email }}'
result: userByEmail
```

### extensionMethod backend:firebase.auth.getUserByPhoneNumber
An extension method on the backend, called as `firebase.auth.getUserByPhoneNumber`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ phoneNumber: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.3.action:
```yaml
kind: call
call: firebase.auth.getUserByPhoneNumber
input: '${{ "phoneNumber": input.phoneNumber }}'
result: userByPhone
```

### extensionMethod backend:firebase.auth.getUserByProviderUid
An extension method on the backend, called as `firebase.auth.getUserByProviderUid`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; uid: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.4.action:
```yaml
kind: call
call: firebase.auth.getUserByProviderUid
input: '${{ "providerId": "google.com", "uid": input.googleUid }}'
result: googleUser
```

### extensionMethod backend:firebase.auth.getUsers
An extension method on the backend, called as `firebase.auth.getUsers`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ identifiers: {…}[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ users: { uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }[]; notFound: {…}[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.5.action:
```yaml
kind: call
call: firebase.auth.getUsers
input: >-
  ${{ "identifiers": [{ "uid": input.uid }, { "email": input.email }, { "phoneNumber":
  input.phoneNumber }] }}
result: lookup
```

### extensionMethod backend:firebase.auth.listUsers
An extension method on the backend, called as `firebase.auth.listUsers`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ maxResults?: integer; pageToken?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ users: { uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }[]; pageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.6.action:
```yaml
kind: call
call: firebase.auth.listUsers
input: '${{ "maxResults": 100 }}'
result: userPage
```

### extensionMethod backend:firebase.auth.deleteUser
An extension method on the backend, called as `firebase.auth.deleteUser`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.auth.deleteUsers
An extension method on the backend, called as `firebase.auth.deleteUsers`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uids: string[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ successCount: integer; failureCount: integer; errors: { index: integer; error: { message: string } }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.25.action:
```yaml
kind: call
call: firebase.auth.deleteUsers
input: '${{ "uids": ["legacy-1001", input.googleUid] }}'
result: deleteResult
```

### extensionMethod backend:firebase.auth.updateUser
An extension method on the backend, called as `firebase.auth.updateUser`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid: string; properties?: { email?: string; emailVerified?: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; password?: string; disabled?: boolean; multiFactor?: { enrolledFactors: { uid?: string; displayName?: string; enrollmentTime?: string; factorId: string; phoneNumber: string }[] }; providerToLink?: { uid?: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId?: string }; providersToUnlink?: string[] }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; email?: string; emailVerified: boolean; displayName?: string; photoURL?: string; phoneNumber?: string; disabled: boolean; metadata: { creationTime?: string; lastSignInTime?: string; lastRefreshTime?: string }; providerData: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; passwordHash?: string; passwordSalt?: string; customClaims?: {  }; tenantId?: string; tokensValidAfterTime?: string; multiFactor?: { enrolledFactors: { uid: string; displayName?: string; factorId: string; enrollmentTime?: string; phoneNumber?: string }[] } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.7.action:
```yaml
kind: call
call: firebase.auth.updateUser
input: '${{ "uid": input.uid, "properties": { "displayName": "Ada Lovelace", "emailVerified": true } }}'
result: updatedUser
```

### extensionMethod backend:firebase.auth.setCustomUserClaims
An extension method on the backend, called as `firebase.auth.setCustomUserClaims`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid: string; customUserClaims: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.8.action:
```yaml
kind: call
call: firebase.auth.setCustomUserClaims
input: '${{ "uid": input.uid, "customUserClaims": { "role": "editor" } }}'
```

### extensionMethod backend:firebase.auth.revokeRefreshTokens
An extension method on the backend, called as `firebase.auth.revokeRefreshTokens`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.9.action:
```yaml
kind: call
call: firebase.auth.revokeRefreshTokens
input: '${{ "uid": input.uid }}'
```

### extensionMethod backend:firebase.auth.importUsers
An extension method on the backend, called as `firebase.auth.importUsers`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ users: { uid: string; email?: string; emailVerified?: boolean; displayName?: string; phoneNumber?: string; photoURL?: string; disabled?: boolean; metadata?: { creationTime?: string; lastSignInTime?: string }; providerData?: { uid: string; displayName?: string; email?: string; phoneNumber?: string; photoURL?: string; providerId: string }[]; customClaims?: {  }; passwordHash?: string; passwordSalt?: string; tenantId?: string; multiFactor?: { enrolledFactors: { uid?: string; displayName?: string; enrollmentTime?: string; factorId: string; phoneNumber: string }[] } }[]; options?: { hash: { algorithm: string; key?: string; saltSeparator?: string; rounds?: integer; memoryCost?: integer; parallelization?: integer; blockSize?: integer; derivedKeyLength?: integer } }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ successCount: integer; failureCount: integer; errors: { index: integer; error: { message: string } }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.10.action:
```yaml
kind: call
call: firebase.auth.importUsers
input: >-
  ${{ "users": [{ "uid": "legacy-1001", "email": "legacy@example.com", "emailVerified": true,
  "displayName": "Legacy member" }] }}
result: importResult
```

### extensionMethod backend:firebase.auth.createCustomToken
An extension method on the backend, called as `firebase.auth.createCustomToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ uid: string; developerClaims?: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ token: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.11.action:
```yaml
kind: call
call: firebase.auth.createCustomToken
input: '${{ "uid": input.uid, "developerClaims": { "plan": "pro" } }}'
result: customToken
```

### extensionMethod backend:firebase.auth.verifyIdToken
An extension method on the backend, called as `firebase.auth.verifyIdToken`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ idToken: string; checkRevoked?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; sub: string; aud: string; iss: string; iat: integer; exp: integer; auth_time: integer; email?: string; email_verified?: boolean; phone_number?: string; picture?: string; firebase: { identities: {  }; sign_in_provider: string; sign_in_second_factor?: string; second_factor_identifier?: string; tenant?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.12.action:
```yaml
kind: call
call: firebase.auth.verifyIdToken
input: '${{ "idToken": input.idToken, "checkRevoked": true }}'
result: decodedToken
```

### extensionMethod backend:firebase.auth.createSessionCookie
An extension method on the backend, called as `firebase.auth.createSessionCookie`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ idToken: string; expiresIn: integer; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ sessionCookie: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.13.action:
```yaml
kind: call
call: firebase.auth.createSessionCookie
input: '${{ "idToken": input.idToken, "expiresIn": 432000000 }}'
result: session
```

### extensionMethod backend:firebase.auth.verifySessionCookie
An extension method on the backend, called as `firebase.auth.verifySessionCookie`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ sessionCookie: string; checkRevoked?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ uid: string; sub: string; aud: string; iss: string; iat: integer; exp: integer; auth_time: integer; email?: string; email_verified?: boolean; phone_number?: string; picture?: string; firebase: { identities: {  }; sign_in_provider: string; sign_in_second_factor?: string; second_factor_identifier?: string; tenant?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.14.action:
```yaml
kind: call
call: firebase.auth.verifySessionCookie
input: '${{ "sessionCookie": session.sessionCookie, "checkRevoked": true }}'
result: sessionClaims
```

### extensionMethod backend:firebase.auth.generatePasswordResetLink
An extension method on the backend, called as `firebase.auth.generatePasswordResetLink`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; actionCodeSettings?: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; minimumVersion?: string; installApp?: boolean }; linkDomain?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ link: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.15.action:
```yaml
kind: call
call: firebase.auth.generatePasswordResetLink
input: '${{ "email": input.email, "actionCodeSettings": { "url": "https://app.example.com/reset-done" } }}'
result: resetLink
```

### extensionMethod backend:firebase.auth.generateEmailVerificationLink
An extension method on the backend, called as `firebase.auth.generateEmailVerificationLink`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; actionCodeSettings?: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; minimumVersion?: string; installApp?: boolean }; linkDomain?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ link: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.16.action:
```yaml
kind: call
call: firebase.auth.generateEmailVerificationLink
input: '${{ "email": input.email }}'
result: verificationLink
```

### extensionMethod backend:firebase.auth.generateVerifyAndChangeEmailLink
An extension method on the backend, called as `firebase.auth.generateVerifyAndChangeEmailLink`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; newEmail: string; actionCodeSettings?: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; minimumVersion?: string; installApp?: boolean }; linkDomain?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ link: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.17.action:
```yaml
kind: call
call: firebase.auth.generateVerifyAndChangeEmailLink
input: '${{ "email": input.email, "newEmail": input.newEmail }}'
result: changeEmailLink
```

### extensionMethod backend:firebase.auth.generateSignInWithEmailLink
An extension method on the backend, called as `firebase.auth.generateSignInWithEmailLink`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; actionCodeSettings: { url: string; handleCodeInApp?: boolean; iOS?: { bundleId: string }; android?: { packageName: string; minimumVersion?: string; installApp?: boolean }; linkDomain?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ link: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.18.action:
```yaml
kind: call
call: firebase.auth.generateSignInWithEmailLink
input: >-
  ${{ "email": input.email, "actionCodeSettings": { "url": "https://app.example.com/finish-sign-in",
  "handleCodeInApp": true, "iOS": { "bundleId": "com.example.app" }, "android": { "packageName":
  "com.example.app", "installApp": true, "minimumVersion": "12" } } }}
result: signInLink
```

### extensionMethod backend:firebase.auth.listProviderConfigs
An extension method on the backend, called as `firebase.auth.listProviderConfigs`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ options: { type: string; maxResults?: integer; pageToken?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ providers: { providerId: string; displayName?: string; enabled: boolean }[]; pageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.22.action:
```yaml
kind: call
call: firebase.auth.listProviderConfigs
input: '${{ "options": { "type": "oidc", "maxResults": 10 } }}'
result: providerConfigs
```

### extensionMethod backend:firebase.auth.getProviderConfig
An extension method on the backend, called as `firebase.auth.getProviderConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ providerId: string; displayName?: string; enabled: boolean; idpEntityId?: string; ssoURL?: string; x509Certificates?: string[]; rpEntityId?: string; callbackURL?: string; clientId?: string; issuer?: string; clientSecret?: string; responseType?: { idToken?: boolean; code?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.20.action:
```yaml
kind: call
call: firebase.auth.getProviderConfig
input: '${{ "providerId": "oidc.partner" }}'
result: fetchedProviderConfig
```

### extensionMethod backend:firebase.auth.deleteProviderConfig
An extension method on the backend, called as `firebase.auth.deleteProviderConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.23.action:
```yaml
kind: call
call: firebase.auth.deleteProviderConfig
input: '${{ "providerId": "oidc.partner" }}'
```

### extensionMethod backend:firebase.auth.updateProviderConfig
An extension method on the backend, called as `firebase.auth.updateProviderConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ providerId: string; updatedConfig: { displayName?: string; enabled?: boolean; clientId?: string; issuer?: string; clientSecret?: string; responseType?: { idToken?: boolean; code?: boolean }; idpEntityId?: string; ssoURL?: string; x509Certificates?: string[]; rpEntityId?: string; callbackURL?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ providerId: string; displayName?: string; enabled: boolean; idpEntityId?: string; ssoURL?: string; x509Certificates?: string[]; rpEntityId?: string; callbackURL?: string; clientId?: string; issuer?: string; clientSecret?: string; responseType?: { idToken?: boolean; code?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.21.action:
```yaml
kind: call
call: firebase.auth.updateProviderConfig
input: >-
  ${{ "providerId": "oidc.partner", "updatedConfig": { "displayName": "Partner single sign-on",
  "enabled": true } }}
result: updatedProviderConfig
```

### extensionMethod backend:firebase.auth.createProviderConfig
An extension method on the backend, called as `firebase.auth.createProviderConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config: { providerId: string; displayName?: string; enabled: boolean; clientId?: string; issuer?: string; clientSecret?: string; responseType?: { idToken?: boolean; code?: boolean }; idpEntityId?: string; ssoURL?: string; x509Certificates?: string[]; rpEntityId?: string; callbackURL?: string } }"}
Output: {"kind":"inline","preview":"{ providerId: string; displayName?: string; enabled: boolean; idpEntityId?: string; ssoURL?: string; x509Certificates?: string[]; rpEntityId?: string; callbackURL?: string; clientId?: string; issuer?: string; clientSecret?: string; responseType?: { idToken?: boolean; code?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminAuth.steps.19.action:
```yaml
kind: call
call: firebase.auth.createProviderConfig
input: >-
  ${{ "config": { "providerId": "oidc.partner", "displayName": "Partner SSO", "enabled": true,
  "clientId": "partner-client", "issuer": "https://login.partner.example.com", "clientSecret":
  input.oidcClientSecret, "responseType": { "code": true } } }}
result: providerConfig
```

### extensionMethod backend:firebase.firestore.getDocument
An extension method on the backend, called as `firebase.firestore.getDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; fieldMask?: string[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/j_CAOn6SDgYSie3TAgUaI.yaml at ReadCustomDomain.steps.0.action:
```yaml
kind: call
call: firebase.firestore.getDocument
input: '${{ "path": "custom-domains/" + input.domain }}'
result: snap
```

### extensionMethod backend:firebase.firestore.getDocuments
An extension method on the backend, called as `firebase.firestore.getDocuments`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ paths: string[]; fieldMask?: string[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }[] }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-go.yaml at FirebaseAdminFirestore.steps.2.action:
```yaml
kind: call
call: firebase.firestore.getDocuments
input: '${{ "paths": ["orders/" + input.orderId, "orders/" + input.otherOrderId] }}'
result: orderDocs
```

### extensionMethod backend:firebase.firestore.createDocument
An extension method on the backend, called as `firebase.firestore.createDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: AppModelType; transforms?: object; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ writeTime: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/analytics-service/X7Tew7GBrxv2LxzzRFLUi.yaml at CreateUserDoc.steps.0.action:
```yaml
kind: call
call: firebase.firestore.createDocument
input: '${{ "path": "platform-users/" + input.userId, "data": input.user }}'
```

### extensionMethod backend:firebase.firestore.setDocument
An extension method on the backend, called as `firebase.firestore.setDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: AppModelType; merge?: boolean; mergeFields?: string[]; transforms?: object; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ writeTime: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/69Bio7srVfj386x6kOf4a.yaml at StoreTrack.steps.0.action:
```yaml
kind: call
call: firebase.firestore.setDocument
input: '${{ "path": "itunes-tracks/" + string(input.trackId), "data": { "trackId": input.trackId } }}'
```

### extensionMethod backend:firebase.firestore.updateDocument
An extension method on the backend, called as `firebase.firestore.updateDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; data: AppModelType; transforms?: object; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ writeTime: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFirestore.steps.5.action:
```yaml
kind: call
call: firebase.firestore.updateDocument
input: '${{ "path": "orders/" + input.orderId, "data": { "status": "confirmed" } }}'
result: orderUpdate
```

### extensionMethod backend:firebase.firestore.deleteDocument
An extension method on the backend, called as `firebase.firestore.deleteDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFirestore.steps.12.action:
```yaml
kind: call
call: firebase.firestore.deleteDocument
input: '${{ "path": "drafts/" + input.orderId }}'
```

### extensionMethod backend:firebase.firestore.queryDocuments
An extension method on the backend, called as `firebase.firestore.queryDocuments`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; offset?: integer; startAt?: {…}[]; endAt?: {…}[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }[] }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/LtmbSbx1FbWzOxX909__U.yaml at LoadPaywallPrepInputs.steps.4.action:
```yaml
kind: call
call: firebase.firestore.queryDocuments
input: '${{ "collectionPath": "projects/" + input.projectId + "/paywall-products" }}'
result: productsSnap
```

### extensionMethod backend:firebase.firestore.queryCollectionGroup
An extension method on the backend, called as `firebase.firestore.queryCollectionGroup`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionId: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }[] }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFirestore.steps.7.action:
```yaml
kind: call
call: firebase.firestore.queryCollectionGroup
input: >-
  ${{ "collectionId": "lineItems", "filters": [{ "field": "sku", "op": "==", "value": input.sku }],
  "limit": 50 }}
result: skuLines
```

### extensionMethod backend:firebase.firestore.listCollections
An extension method on the backend, called as `firebase.firestore.listCollections`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ parentPath?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ collections: string[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFirestore.steps.9.action:
```yaml
kind: call
call: firebase.firestore.listCollections
input: '${{ "parentPath": "orders/" + input.orderId }}'
result: orderSubcollections
```

### extensionMethod backend:firebase.firestore.batchWrite
An extension method on the backend, called as `firebase.firestore.batchWrite`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ operations: { op: string; path: string; data?: {  }; merge?: boolean; transforms?: object }[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-admin-go.yaml at FirebaseAdminFirestore.steps.10.action:
```yaml
kind: call
call: firebase.firestore.batchWrite
input: >-
  ${{ "operations": [{ "op": "set", "path": "customers/" + input.customerId, "data": { "lastSku":
  input.sku }, "merge": true }, { "op": "update", "path": "orders/" + input.orderId, "data": {
  "status": "batched" } }, { "op": "delete", "path": "drafts/" + input.otherOrderId }] }}
```

### extensionMethod backend:firebase.firestore.runTransaction
An extension method on the backend, called as `firebase.firestore.runTransaction`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ body: string; ctxName?: string; payload?: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.firestore.recursiveDelete
An extension method on the backend, called as `firebase.firestore.recursiveDelete`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFirestore.steps.11.action:
```yaml
kind: call
call: firebase.firestore.recursiveDelete
input: '${{ "path": "carts/" + input.customerId }}'
```

### extensionMethod backend:firebase.firestore.countDocuments
An extension method on the backend, called as `firebase.firestore.countDocuments`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ count: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/PCu_-nBpMd3vSabqcYURi.yaml at CountUserProjects.steps.0.action:
```yaml
kind: call
call: firebase.firestore.countDocuments
input: '${{ "collectionPath": "users/" + input.uid + "/projects" }}'
result: snap
```

### extensionMethod backend:firebase.firestore.terminate
An extension method on the backend, called as `firebase.firestore.terminate`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFirestore.steps.13.action:
```yaml
kind: call
call: firebase.firestore.terminate
input: ${{ }}
```

### extensionMethod backend:firebase.firestore.txGetDocument
An extension method on the backend, called as `firebase.firestore.txGetDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; fieldMask?: string[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/analytics-service/X7Tew7GBrxv2LxzzRFLUi.yaml at UpdateUserTxBody.steps.1.action:
```yaml
kind: call
call: firebase.firestore.txGetDocument
input: '${{ "tx": input.tx, "path": path }}'
result: snap
```

### extensionMethod backend:firebase.firestore.txGetDocuments
An extension method on the backend, called as `firebase.firestore.txGetDocuments`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; paths: string[]; fieldMask?: string[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }[] }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSettleOrderTx.steps.1.action:
```yaml
kind: call
call: firebase.firestore.txGetDocuments
input: '${{ "tx": input.tx, "paths": ["customers/" + input.customerId, "stock/" + input.sku] }}'
result: related
```

### extensionMethod backend:firebase.firestore.txCreateDocument
An extension method on the backend, called as `firebase.firestore.txCreateDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; data: AppModelType; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSettleOrderTx.steps.4.action:
```yaml
kind: call
call: firebase.firestore.txCreateDocument
input: >-
  ${{ "tx": input.tx, "path": "invoices/" + input.orderId, "data": { "orderId": input.orderId,
  "total": input.total } }}
```

### extensionMethod backend:firebase.firestore.txSetDocument
An extension method on the backend, called as `firebase.firestore.txSetDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; data: AppModelType; merge?: boolean; mergeFields?: string[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/PCu_-nBpMd3vSabqcYURi.yaml at SyncGlobalCollectionsTxBody.steps.11.action.steps.0.action:
```yaml
kind: call
call: firebase.firestore.txSetDocument
input: '${{ "tx": input.tx, "path": writeDoc.path, "data": writeDoc.data }}'
```

### extensionMethod backend:firebase.firestore.txUpdateDocument
An extension method on the backend, called as `firebase.firestore.txUpdateDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; data: AppModelType; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/analytics-service/X7Tew7GBrxv2LxzzRFLUi.yaml at UpdateUserTxBody.steps.10.action:
```yaml
kind: call
call: firebase.firestore.txUpdateDocument
input: '${{ "tx": input.tx, "path": path, "data": updates }}'
```

### extensionMethod backend:firebase.firestore.txDeleteDocument
An extension method on the backend, called as `firebase.firestore.txDeleteDocument`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; path: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/b4HbYZwvgBT-dOY9qypF-.yaml at DeleteSubscriptionTxBody.steps.2.action.cases.0.steps.0.action:
```yaml
kind: call
call: firebase.firestore.txDeleteDocument
input: '${{ "tx": input.tx, "path": path }}'
```

### extensionMethod backend:firebase.firestore.txQueryDocuments
An extension method on the backend, called as `firebase.firestore.txQueryDocuments`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; collectionPath: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; offset?: integer; startAt?: {…}[]; endAt?: {…}[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }[] }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/PCu_-nBpMd3vSabqcYURi.yaml at SyncGlobalCollectionsTxBody.steps.3.action:
```yaml
kind: call
call: firebase.firestore.txQueryDocuments
input: '${{ "tx": input.tx, "collectionPath": "onboardings" }}'
result: destOnboardings
```

### extensionMethod backend:firebase.firestore.txQueryCollectionGroup
An extension method on the backend, called as `firebase.firestore.txQueryCollectionGroup`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tx: { kind: string; value: {…} }; collectionId: string; filters?: { field: string; op: string; value: {…} }[]; orderBy?: { field: string; direction?: string }[]; limit?: integer; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ docs: { id: string; exists: boolean; data?: AppModelType; createTime?: string; updateTime?: string }[] }"}
Generic AppModelType: null
Generic DbModelType: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSettleOrderTx.steps.3.action:
```yaml
kind: call
call: firebase.firestore.txQueryCollectionGroup
input: >-
  ${{ "tx": input.tx, "collectionId": "lineItems", "filters": [{ "field": "sku", "op": "==",
  "value": input.sku }] }}
result: reservedLines
```

### extensionMethod backend:firebase.firestore.callConnector
An extension method on the backend, called as `firebase.firestore.callConnector`.

#### Facts
Languages: TypeScript, Go, Python.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.get
An extension method on the backend, called as `firebase.database.get`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ value: ValueType; exists: boolean; key?: string }"}
Generic ValueType: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.set
An extension method on the backend, called as `firebase.database.set`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; value: {…}; priority?: string | number; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.update
An extension method on the backend, called as `firebase.database.update`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; updates: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.remove
An extension method on the backend, called as `firebase.database.remove`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.push
An extension method on the backend, called as `firebase.database.push`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; value: {…}; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ key: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.query
An extension method on the backend, called as `firebase.database.query`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; orderBy?: string; orderByChild?: string; startAt?: string | number | boolean; endAt?: string | number | boolean; equalTo?: string | number | boolean; limitToFirst?: integer; limitToLast?: integer; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ snapshots: { key: string; value: {…} }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.database.getRules
An extension method on the backend, called as `firebase.database.getRules`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ rules: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDatabase.steps.6.action:
```yaml
kind: call
call: firebase.database.getRules
input: ${{ }}
result: rules
```

### extensionMethod backend:firebase.database.getRulesJSON
An extension method on the backend, called as `firebase.database.getRulesJSON`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ rules: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDatabase.steps.7.action:
```yaml
kind: call
call: firebase.database.getRulesJSON
input: ${{ }}
result: rulesJson
```

### extensionMethod backend:firebase.database.setRules
An extension method on the backend, called as `firebase.database.setRules`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ source: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDatabase.steps.8.action:
```yaml
kind: call
call: firebase.database.setRules
input: '${{ "source": rules.rules }}'
```

### extensionMethod backend:firebase.database.transaction
An extension method on the backend, called as `firebase.database.transaction`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ path: string; body: string; ctxName?: string; payload?: {  }; applyLocally?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ committed: boolean; snapshot: { exists: boolean; key?: string; val: T } }"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDatabase.steps.5.action:
```yaml
kind: call
call: firebase.database.transaction
input: >-
  ${{ "path": "visits/" + input.roomId, "body": "#/FirebaseAdminCountVisitTx", "ctxName": "ctx",
  "payload": ctx.currentData }}
result: visits
```

### extensionMethod backend:firebase.database.callConnector
An extension method on the backend, called as `firebase.database.callConnector`.

#### Facts
Languages: TypeScript, Go, Python.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.storage.uploadFile
An extension method on the backend, called as `firebase.storage.uploadFile`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; data: string; contentType?: string; metadata?: object; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; size: integer; contentType?: string; md5Hash?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.0.action:
```yaml
kind: call
call: firebase.storage.uploadFile
input: >-
  ${{ "filePath": "avatars/" + input.userId + "/original.png", "data": input.fileData,
  "contentType": "image/png" }}
result: uploaded
```

### extensionMethod backend:firebase.storage.downloadFile
An extension method on the backend, called as `firebase.storage.downloadFile`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/o6tc-HL6xjWKxUiRq0_OQ.yaml at ReadWebOnboardingStorage.steps.1.action:
```yaml
kind: call
call: firebase.storage.downloadFile
input: '${{ "filePath": filePath }}'
result: aliasFile
```

### extensionMethod backend:firebase.storage.deleteFile
An extension method on the backend, called as `firebase.storage.deleteFile`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/LtmbSbx1FbWzOxX909__U.yaml at DeletePreviousAliasFile.steps.4.action.cases.0.steps.0.action:
```yaml
kind: call
call: firebase.storage.deleteFile
input: '${{ "filePath": filePath }}'
```

### extensionMethod backend:firebase.storage.moveFile
An extension method on the backend, called as `firebase.storage.moveFile`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ sourcePath: string; destPath: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.6.action:
```yaml
kind: call
call: firebase.storage.moveFile
input: >-
  ${{ "sourcePath": "avatars/" + input.userId + "/backup.png", "destPath": "archive/" + input.userId
  + "/avatar.png" }}
```

### extensionMethod backend:firebase.storage.copyFile
An extension method on the backend, called as `firebase.storage.copyFile`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ sourcePath: string; destPath: string; destBucket?: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ metadata: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.5.action:
```yaml
kind: call
call: firebase.storage.copyFile
input: >-
  ${{ "sourcePath": "avatars/" + input.userId + "/original.png", "destPath": "avatars/" +
  input.userId + "/backup.png" }}
```

### extensionMethod backend:firebase.storage.getFileMetadata
An extension method on the backend, called as `firebase.storage.getFileMetadata`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; size: integer; contentType?: string; updated: string; generation: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.3.action:
```yaml
kind: call
call: firebase.storage.getFileMetadata
input: '${{ "filePath": "avatars/" + input.userId + "/original.png" }}'
result: metadata
```

### extensionMethod backend:firebase.storage.setFileMetadata
An extension method on the backend, called as `firebase.storage.setFileMetadata`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; metadata: object; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ metadata: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.4.action:
```yaml
kind: call
call: firebase.storage.setFileMetadata
input: >-
  ${{ "filePath": "avatars/" + input.userId + "/original.png", "metadata": { "cacheControl":
  "public, max-age=3600" } }}
result: updatedMetadata
```

### extensionMethod backend:firebase.storage.fileExists
An extension method on the backend, called as `firebase.storage.fileExists`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/LtmbSbx1FbWzOxX909__U.yaml at DeletePreviousAliasFile.steps.3.action:
```yaml
kind: call
call: firebase.storage.fileExists
input: '${{ "filePath": filePath }}'
result: existing
```

### extensionMethod backend:firebase.storage.listFiles
An extension method on the backend, called as `firebase.storage.listFiles`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ prefix?: string; delimiter?: string; maxResults?: integer; pageToken?: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; size: integer }[]; pageToken?: string; prefixes?: string[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.7.action:
```yaml
kind: call
call: firebase.storage.listFiles
input: '${{ "prefix": "avatars/" + input.userId + "/", "maxResults": 50 }}'
result: avatarFiles
```

### extensionMethod backend:firebase.storage.getSignedUrl
An extension method on the backend, called as `firebase.storage.getSignedUrl`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; action: string; expires: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.8.action:
```yaml
kind: call
call: firebase.storage.getSignedUrl
input: >-
  ${{ "filePath": "avatars/" + input.userId + "/original.png", "action": "read", "expires":
  "2030-01-01T00:00:00Z" }}
result: signedUrl
```

### extensionMethod backend:firebase.storage.getDownloadUrl
An extension method on the backend, called as `firebase.storage.getDownloadUrl`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ filePath: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminStorage.steps.9.action:
```yaml
kind: call
call: firebase.storage.getDownloadUrl
input: '${{ "filePath": "avatars/" + input.userId + "/original.png" }}'
result: downloadUrl
```

### extensionMethod backend:firebase.messaging.send
An extension method on the backend, called as `firebase.messaging.send`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ message: {…}; dryRun?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ messageId: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminMessaging.steps.0.action:
```yaml
kind: call
call: firebase.messaging.send
input: >-
  ${{ "message": { "fid": input.fcmFid, "notification": { "title": "Order shipped", "body": "Your
  order is on its way" }, "webpush": { "notification": { "title": "Order shipped", "actions":
  input.pushActions } } } }}
result: sent
```

### extensionMethod backend:firebase.messaging.sendEach
An extension method on the backend, called as `firebase.messaging.sendEach`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ messages: {…}[]; dryRun?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ successCount: integer; failureCount: integer; responses: { success: boolean; messageId?: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminMessaging.steps.1.action:
```yaml
kind: call
call: firebase.messaging.sendEach
input: '${{ "messages": input.outbox }}'
result: batch
```

### extensionMethod backend:firebase.messaging.sendEachForMulticast
An extension method on the backend, called as `firebase.messaging.sendEachForMulticast`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ message: { data?: object; notification?: { title?: string; body?: string; imageUrl?: string }; android?: { collapseKey?: string; priority?: string; ttl?: integer; restrictedPackageName?: string; data?: object; notification?: { title?: string; body?: string; icon?: string; color?: string; sound?: string; tag?: string; imageUrl?: string; clickAction?: string; bodyLocKey?: string; bodyLocArgs?: string[]; titleLocKey?: string; titleLocArgs?: string[]; channelId?: string; ticker?: string; sticky?: boolean; eventTimestamp?: string; localOnly?: boolean; priority?: string; vibrateTimingsMillis?: integer[]; defaultVibrateTimings?: boolean; defaultSound?: boolean; lightSettings?: { color: string; lightOnDurationMillis: integer; lightOffDurationMillis: integer }; defaultLightSettings?: boolean; visibility?: string; notificationCount?: integer; proxy?: string }; fcmOptions?: { analyticsLabel?: string }; directBootOk?: boolean; bandwidthConstrainedOk?: boolean; restrictedSatelliteOk?: boolean }; webpush?: { headers?: object; data?: object; notification?: { title?: string; actions?: { action: string; icon?: string; title: string }[]; badge?: string; body?: string; dir?: string; icon?: string; image?: string; lang?: string; renotify?: boolean; requireInteraction?: boolean; silent?: boolean; tag?: string; timestamp?: integer; vibrate?: {…} }; fcmOptions?: { link?: string } }; apns?: { liveActivityToken?: string; headers?: object; payload?: { aps: { alert?: {…}; badge?: integer; sound?: {…}; contentAvailable?: boolean; mutableContent?: boolean; category?: string; threadId?: string } }; fcmOptions?: { analyticsLabel?: string; imageUrl?: string } }; fcmOptions?: { analyticsLabel?: string }; fids: string[] }; dryRun?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ successCount: integer; failureCount: integer; responses: { success: boolean; messageId?: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminMessaging.steps.2.action:
```yaml
kind: call
call: firebase.messaging.sendEachForMulticast
input: >-
  ${{ "message": { "fids": input.fcmFids, "notification": { "title": "Flash sale", "body": "Ends at
  midnight" } } }}
result: multicast
```

### extensionMethod backend:firebase.messaging.subscribeToTopic
An extension method on the backend, called as `firebase.messaging.subscribeToTopic`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tokens: string[]; topic: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ successCount: integer; failureCount: integer; errors: { index: integer; error: { reason: string } }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminMessaging.steps.3.action:
```yaml
kind: call
call: firebase.messaging.subscribeToTopic
input: '${{ "tokens": input.fcmTokens, "topic": "order-updates" }}'
result: subscribed
```

### extensionMethod backend:firebase.messaging.unsubscribeFromTopic
An extension method on the backend, called as `firebase.messaging.unsubscribeFromTopic`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tokens: string[]; topic: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ successCount: integer; failureCount: integer; errors: { index: integer; error: { reason: string } }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminMessaging.steps.4.action:
```yaml
kind: call
call: firebase.messaging.unsubscribeFromTopic
input: '${{ "tokens": input.fcmTokens, "topic": "flash-sales" }}'
result: unsubscribed
```

### extensionMethod backend:firebase.functions.enqueueTask
An extension method on the backend, called as `firebase.functions.enqueueTask`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ functionName: string; data: {  }; opts?: { scheduleDelaySeconds?: integer; scheduleTime?: string; dispatchDeadlineSeconds?: integer; id?: string; headers?: object; uri?: string }; region?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminFunctions.steps.0.action:
```yaml
kind: call
call: firebase.functions.enqueueTask
input: '${{ "functionName": input.functionName, "data": input.taskData }}'
```

### extensionMethod backend:firebase.functions.deleteTask
An extension method on the backend, called as `firebase.functions.deleteTask`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ functionName: string; taskId: string; region?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-firebase-admin-python.yaml at FirebaseAdminFunctions.steps.1.action:
```yaml
kind: call
call: firebase.functions.deleteTask
input: '${{ "functionName": input.functionName, "taskId": input.taskId }}'
```

### extensionMethod backend:firebase.remoteConfig.getTemplate
An extension method on the backend, called as `firebase.remoteConfig.getTemplate`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.0.action:
```yaml
kind: call
call: firebase.remoteConfig.getTemplate
input: ${{ }}
result: current
```

### extensionMethod backend:firebase.remoteConfig.getTemplateAtVersion
An extension method on the backend, called as `firebase.remoteConfig.getTemplateAtVersion`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ versionNumber: integer; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.1.action:
```yaml
kind: call
call: firebase.remoteConfig.getTemplateAtVersion
input: '${{ "versionNumber": 6 }}'
result: previous
```

### extensionMethod backend:firebase.remoteConfig.validateTemplate
An extension method on the backend, called as `firebase.remoteConfig.validateTemplate`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ template: { conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.3.action:
```yaml
kind: call
call: firebase.remoteConfig.validateTemplate
input: '${{ "template": drafted }}'
result: validated
```

### extensionMethod backend:firebase.remoteConfig.publishTemplate
An extension method on the backend, called as `firebase.remoteConfig.publishTemplate`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ template: { conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }; force?: boolean; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.4.action:
```yaml
kind: call
call: firebase.remoteConfig.publishTemplate
input: '${{ "template": validated }}'
result: published
```

### extensionMethod backend:firebase.remoteConfig.rollback
An extension method on the backend, called as `firebase.remoteConfig.rollback`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ versionNumber: integer; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.6.action:
```yaml
kind: call
call: firebase.remoteConfig.rollback
input: '${{ "versionNumber": 6 }}'
result: restored
```

### extensionMethod backend:firebase.remoteConfig.listVersions
An extension method on the backend, called as `firebase.remoteConfig.listVersions`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ options?: { pageSize?: integer; pageToken?: string; endVersionNumber?: string; startTime?: string; endTime?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ versions: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean }[]; nextPageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.5.action:
```yaml
kind: call
call: firebase.remoteConfig.listVersions
input: '${{ "options": { "pageSize": 10 } }}'
result: versions
```

### extensionMethod backend:firebase.remoteConfig.createTemplateFromJSON
An extension method on the backend, called as `firebase.remoteConfig.createTemplateFromJSON`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ json: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ conditions: { name: string; expression: string; tagColor?: string }[]; parameters: object; parameterGroups: object; etag: string; version?: { versionNumber?: string; updateTime?: string; updateOrigin?: string; updateType?: string; updateUser?: { email: string; name?: string; imageUrl?: string }; description?: string; rollbackSource?: string; isLegacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminRemoteConfig.steps.2.action:
```yaml
kind: call
call: firebase.remoteConfig.createTemplateFromJSON
input: '${{ "json": input.templateJson }}'
result: drafted
```

### extensionMethod backend:firebase.eventarc.publish
An extension method on the backend, called as `firebase.eventarc.publish`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channelName?: string; events: { type: string; source?: string; specversion?: string; id?: string; time?: string; subject?: string; datacontenttype?: string; data?: {  } | string }[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminEventarc.steps.0.action:
```yaml
kind: call
call: firebase.eventarc.publish
input: >-
  ${{ "channelName": input.channelName, "events": [{ "type": "com.example.user.created", "source":
  "//example/users", "data": { "uid": input.uid } }] }}
```

### extensionMethod backend:firebase.securityRules.getRuleset
An extension method on the backend, called as `firebase.securityRules.getRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; createTime: string; source: { name: string; content: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.1.action:
```yaml
kind: call
call: firebase.securityRules.getRuleset
input: '${{ "name": liveFirestore.name }}'
result: liveRuleset
```

### extensionMethod backend:firebase.securityRules.getFirestoreRuleset
An extension method on the backend, called as `firebase.securityRules.getFirestoreRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; createTime: string; source: { name: string; content: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.0.action:
```yaml
kind: call
call: firebase.securityRules.getFirestoreRuleset
input: ${{ }}
result: liveFirestore
```

### extensionMethod backend:firebase.securityRules.releaseFirestoreRulesetFromSource
An extension method on the backend, called as `firebase.securityRules.releaseFirestoreRulesetFromSource`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ source: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; createTime: string; source: { name: string; content: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.5.action:
```yaml
kind: call
call: firebase.securityRules.releaseFirestoreRulesetFromSource
input: '${{ "source": input.firestoreRules }}'
result: releasedFirestore
```

### extensionMethod backend:firebase.securityRules.releaseFirestoreRuleset
An extension method on the backend, called as `firebase.securityRules.releaseFirestoreRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ruleset: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.4.action:
```yaml
kind: call
call: firebase.securityRules.releaseFirestoreRuleset
input: '${{ "ruleset": ruleset.name }}'
```

### extensionMethod backend:firebase.securityRules.getStorageRuleset
An extension method on the backend, called as `firebase.securityRules.getStorageRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; createTime: string; source: { name: string; content: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.6.action:
```yaml
kind: call
call: firebase.securityRules.getStorageRuleset
input: '${{ "bucket": input.bucket }}'
result: liveStorage
```

### extensionMethod backend:firebase.securityRules.releaseStorageRulesetFromSource
An extension method on the backend, called as `firebase.securityRules.releaseStorageRulesetFromSource`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ source: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; createTime: string; source: { name: string; content: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.7.action:
```yaml
kind: call
call: firebase.securityRules.releaseStorageRulesetFromSource
input: '${{ "source": input.storageRules, "bucket": input.bucket }}'
result: releasedStorage
```

### extensionMethod backend:firebase.securityRules.releaseStorageRuleset
An extension method on the backend, called as `firebase.securityRules.releaseStorageRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ruleset: string; bucket?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.8.action:
```yaml
kind: call
call: firebase.securityRules.releaseStorageRuleset
input: '${{ "ruleset": liveStorage.name, "bucket": input.bucket }}'
```

### extensionMethod backend:firebase.securityRules.createRulesFileFromSource
An extension method on the backend, called as `firebase.securityRules.createRulesFileFromSource`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; source: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; content: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.2.action:
```yaml
kind: call
call: firebase.securityRules.createRulesFileFromSource
input: '${{ "name": "firestore.rules", "source": input.firestoreRules }}'
result: rulesFile
```

### extensionMethod backend:firebase.securityRules.createRuleset
An extension method on the backend, called as `firebase.securityRules.createRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ file: { name: string; content: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; createTime: string; source: { name: string; content: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.3.action:
```yaml
kind: call
call: firebase.securityRules.createRuleset
input: '${{ "file": rulesFile }}'
result: ruleset
```

### extensionMethod backend:firebase.securityRules.deleteRuleset
An extension method on the backend, called as `firebase.securityRules.deleteRuleset`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.10.action:
```yaml
kind: call
call: firebase.securityRules.deleteRuleset
input: '${{ "name": input.retiredRuleset }}'
```

### extensionMethod backend:firebase.securityRules.listRulesetMetadata
An extension method on the backend, called as `firebase.securityRules.listRulesetMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ pageSize?: integer; nextPageToken?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ rulesets: { name: string; createTime: string }[]; nextPageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminSecurityRules.steps.9.action:
```yaml
kind: call
call: firebase.securityRules.listRulesetMetadata
input: '${{ "pageSize": 20 }}'
result: rulesetPage
```

### extensionMethod backend:firebase.dataConnect.executeGraphql
An extension method on the backend, called as `firebase.dataConnect.executeGraphql`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; query: string; variables?: {  }; options?: { operationName?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDataConnect.steps.0.action:
```yaml
kind: call
call: firebase.dataConnect.executeGraphql
input: >-
  ${{ "connectorConfig": { "serviceId": "app", "location": "us-central1" }, "query":
  input.graphqlQuery }}
result: graphqlResult
```

### extensionMethod backend:firebase.dataConnect.executeGraphqlRead
An extension method on the backend, called as `firebase.dataConnect.executeGraphqlRead`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; query: string; variables?: {  }; options?: { operationName?: string }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDataConnect.steps.1.action:
```yaml
kind: call
call: firebase.dataConnect.executeGraphqlRead
input: >-
  ${{ "connectorConfig": { "serviceId": "app", "location": "us-central1" }, "query": "query
  ProjectBySlug($slug: String!) { projects(where: { slug: { eq: $slug } }) { id title } }",
  "variables": { "slug": input.projectSlug } }}
result: readResult
```

### extensionMethod backend:firebase.dataConnect.insert
An extension method on the backend, called as `firebase.dataConnect.insert`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; tableName: string; variables: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDataConnect.steps.2.action:
```yaml
kind: call
call: firebase.dataConnect.insert
input: >-
  ${{ "connectorConfig": { "serviceId": "app", "location": "us-central1" }, "tableName": "project",
  "variables": { "slug": input.projectSlug, "title": "Launch" } }}
result: inserted
```

### extensionMethod backend:firebase.dataConnect.insertMany
An extension method on the backend, called as `firebase.dataConnect.insertMany`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; tableName: string; variables: {  }[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDataConnect.steps.3.action:
```yaml
kind: call
call: firebase.dataConnect.insertMany
input: >-
  ${{ "connectorConfig": { "serviceId": "app", "location": "us-central1" }, "tableName": "task",
  "variables": [{ "title": "Plan" }, { "title": "Ship" }] }}
result: insertedMany
```

### extensionMethod backend:firebase.dataConnect.upsert
An extension method on the backend, called as `firebase.dataConnect.upsert`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; tableName: string; variables: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDataConnect.steps.4.action:
```yaml
kind: call
call: firebase.dataConnect.upsert
input: >-
  ${{ "connectorConfig": { "serviceId": "app", "location": "us-central1" }, "tableName": "project",
  "variables": { "slug": input.projectSlug, "title": "Launch v2" } }}
result: upserted
```

### extensionMethod backend:firebase.dataConnect.upsertMany
An extension method on the backend, called as `firebase.dataConnect.upsertMany`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; tableName: string; variables: {  }[]; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminDataConnect.steps.5.action:
```yaml
kind: call
call: firebase.dataConnect.upsertMany
input: >-
  ${{ "connectorConfig": { "serviceId": "app", "location": "us-central1" }, "tableName": "task",
  "variables": [{ "title": "Plan", "done": true }] }}
result: upsertedMany
```

### extensionMethod backend:firebase.dataConnect.executeQuery
An extension method on the backend, called as `firebase.dataConnect.executeQuery`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; queryName: string; variables?: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.dataConnect.executeMutation
An extension method on the backend, called as `firebase.dataConnect.executeMutation`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ connectorConfig: { location: string; serviceId: string; connector?: string }; mutationName: string; variables?: {  }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.dataConnect.callConnector
An extension method on the backend, called as `firebase.dataConnect.callConnector`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; location: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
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

### extensionMethod backend:firebase.projectManagement.listAndroidApps
An extension method on the backend, called as `firebase.projectManagement.listAndroidApps`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ apps: { appId: string; displayName?: string; platform: string; projectId: string; resourceName: string; packageName: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.1.action:
```yaml
kind: call
call: firebase.projectManagement.listAndroidApps
input: ${{ }}
result: androidApps
```

### extensionMethod backend:firebase.projectManagement.listIosApps
An extension method on the backend, called as `firebase.projectManagement.listIosApps`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ apps: { appId: string; displayName?: string; platform: string; projectId: string; resourceName: string; bundleId: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.2.action:
```yaml
kind: call
call: firebase.projectManagement.listIosApps
input: ${{ }}
result: iosApps
```

### extensionMethod backend:firebase.projectManagement.listAppMetadata
An extension method on the backend, called as `firebase.projectManagement.listAppMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ apps: { appId: string; displayName?: string; platform: string; projectId: string; resourceName: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.0.action:
```yaml
kind: call
call: firebase.projectManagement.listAppMetadata
input: ${{ }}
result: allApps
```

### extensionMethod backend:firebase.projectManagement.createAndroidApp
An extension method on the backend, called as `firebase.projectManagement.createAndroidApp`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ packageName: string; displayName?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ appId: string; displayName?: string; platform: string; projectId: string; resourceName: string; packageName: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.3.action:
```yaml
kind: call
call: firebase.projectManagement.createAndroidApp
input: '${{ "packageName": "com.example.app", "displayName": "Example for Android" }}'
result: androidApp
```

### extensionMethod backend:firebase.projectManagement.createIosApp
An extension method on the backend, called as `firebase.projectManagement.createIosApp`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bundleId: string; displayName?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ appId: string; displayName?: string; platform: string; projectId: string; resourceName: string; bundleId: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.4.action:
```yaml
kind: call
call: firebase.projectManagement.createIosApp
input: '${{ "bundleId": "com.example.app", "displayName": "Example for iOS" }}'
result: iosApp
```

### extensionMethod backend:firebase.projectManagement.setDisplayName
An extension method on the backend, called as `firebase.projectManagement.setDisplayName`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ newDisplayName: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.13.action:
```yaml
kind: call
call: firebase.projectManagement.setDisplayName
input: '${{ "newDisplayName": "Example production" }}'
```

### extensionMethod backend:firebase.projectManagement.getAndroidAppMetadata
An extension method on the backend, called as `firebase.projectManagement.getAndroidAppMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ appId: string; displayName?: string; platform: string; projectId: string; resourceName: string; packageName: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.5.action:
```yaml
kind: call
call: firebase.projectManagement.getAndroidAppMetadata
input: '${{ "appId": androidApp.appId }}'
result: androidMetadata
```

### extensionMethod backend:firebase.projectManagement.getAndroidAppConfig
An extension method on the backend, called as `firebase.projectManagement.getAndroidAppConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ config: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.6.action:
```yaml
kind: call
call: firebase.projectManagement.getAndroidAppConfig
input: '${{ "appId": androidApp.appId }}'
result: androidConfig
```

### extensionMethod backend:firebase.projectManagement.getAndroidAppShaCertificates
An extension method on the backend, called as `firebase.projectManagement.getAndroidAppShaCertificates`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ certificates: { shaHash: string; resourceName?: string; certType: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.8.action:
```yaml
kind: call
call: firebase.projectManagement.getAndroidAppShaCertificates
input: '${{ "appId": androidApp.appId }}'
result: certificates
```

### extensionMethod backend:firebase.projectManagement.addAndroidAppShaCertificate
An extension method on the backend, called as `firebase.projectManagement.addAndroidAppShaCertificate`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; shaHash: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.7.action:
```yaml
kind: call
call: firebase.projectManagement.addAndroidAppShaCertificate
input: '${{ "appId": androidApp.appId, "shaHash": input.shaHash }}'
```

### extensionMethod backend:firebase.projectManagement.deleteAndroidAppShaCertificate
An extension method on the backend, called as `firebase.projectManagement.deleteAndroidAppShaCertificate`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; shaHash: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.9.action:
```yaml
kind: call
call: firebase.projectManagement.deleteAndroidAppShaCertificate
input: '${{ "appId": androidApp.appId, "shaHash": input.shaHash }}'
```

### extensionMethod backend:firebase.projectManagement.getIosAppMetadata
An extension method on the backend, called as `firebase.projectManagement.getIosAppMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ appId: string; displayName?: string; platform: string; projectId: string; resourceName: string; bundleId: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.11.action:
```yaml
kind: call
call: firebase.projectManagement.getIosAppMetadata
input: '${{ "appId": iosApp.appId }}'
result: iosMetadata
```

### extensionMethod backend:firebase.projectManagement.getIosAppConfig
An extension method on the backend, called as `firebase.projectManagement.getIosAppConfig`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ config: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.12.action:
```yaml
kind: call
call: firebase.projectManagement.getIosAppConfig
input: '${{ "appId": iosApp.appId }}'
result: iosConfig
```

### extensionMethod backend:firebase.projectManagement.setAndroidAppDisplayName
An extension method on the backend, called as `firebase.projectManagement.setAndroidAppDisplayName`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ appId: string; displayName: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminProjectManagement.steps.10.action:
```yaml
kind: call
call: firebase.projectManagement.setAndroidAppDisplayName
input: '${{ "appId": androidApp.appId, "displayName": "Example" }}'
```

### extensionMethod backend:firebase.tenantManager.getTenant
An extension method on the backend, called as `firebase.tenantManager.getTenant`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tenantId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ tenantId: string; displayName?: string; anonymousSignInEnabled?: boolean; emailSignInConfig?: { enabled: boolean; passwordRequired?: boolean }; testPhoneNumbers?: object; multiFactorConfig?: { state: string; factorIds?: string[]; providerConfigs?: { state: string; totpProviderConfig?: { adjacentIntervals?: integer } }[] }; smsRegionConfig?: {…}; recaptchaConfig?: { emailPasswordEnforcementState?: string; phoneEnforcementState?: string; managedRules?: { endScore: number; action?: string }[]; recaptchaKeys?: { type?: string; key: string }[]; useAccountDefender?: boolean; useSmsBotScore?: boolean; useSmsTollFraudProtection?: boolean; smsTollFraudManagedRules?: { startScore: number; action?: string }[] }; passwordPolicyConfig?: { enforcementState?: string; forceUpgradeOnSignin?: boolean; constraints?: { requireUppercase?: boolean; requireLowercase?: boolean; requireNonAlphanumeric?: boolean; requireNumeric?: boolean; minLength?: integer; maxLength?: integer } }; emailPrivacyConfig?: { enableImprovedEmailPrivacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminTenantManager.steps.1.action:
```yaml
kind: call
call: firebase.tenantManager.getTenant
input: '${{ "tenantId": tenant.tenantId }}'
result: fetchedTenant
```

### extensionMethod backend:firebase.tenantManager.listTenants
An extension method on the backend, called as `firebase.tenantManager.listTenants`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ maxResults?: integer; pageToken?: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ tenants: { tenantId: string; displayName?: string; anonymousSignInEnabled?: boolean; emailSignInConfig?: { enabled: boolean; passwordRequired?: boolean }; testPhoneNumbers?: object; multiFactorConfig?: { state: string; factorIds?: string[]; providerConfigs?: { state: string; totpProviderConfig?: { adjacentIntervals?: integer } }[] }; smsRegionConfig?: {…}; recaptchaConfig?: { emailPasswordEnforcementState?: string; phoneEnforcementState?: string; managedRules?: { endScore: number; action?: string }[]; recaptchaKeys?: { type?: string; key: string }[]; useAccountDefender?: boolean; useSmsBotScore?: boolean; useSmsTollFraudProtection?: boolean; smsTollFraudManagedRules?: { startScore: number; action?: string }[] }; passwordPolicyConfig?: { enforcementState?: string; forceUpgradeOnSignin?: boolean; constraints?: { requireUppercase?: boolean; requireLowercase?: boolean; requireNonAlphanumeric?: boolean; requireNumeric?: boolean; minLength?: integer; maxLength?: integer } }; emailPrivacyConfig?: { enableImprovedEmailPrivacy?: boolean } }[]; pageToken?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminTenantManager.steps.3.action:
```yaml
kind: call
call: firebase.tenantManager.listTenants
input: '${{ "maxResults": 20, "pageToken": input.pageToken }}'
result: tenantPage
```

### extensionMethod backend:firebase.tenantManager.createTenant
An extension method on the backend, called as `firebase.tenantManager.createTenant`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tenantOptions: { displayName?: string; emailSignInConfig?: { enabled: boolean; passwordRequired?: boolean }; anonymousSignInEnabled?: boolean; testPhoneNumbers?: object; multiFactorConfig?: { state: string; factorIds?: string[]; providerConfigs?: { state: string; totpProviderConfig?: { adjacentIntervals?: integer } }[] }; smsRegionConfig?: {…}; recaptchaConfig?: { emailPasswordEnforcementState?: string; phoneEnforcementState?: string; managedRules?: { endScore: number; action?: string }[]; recaptchaKeys?: { type?: string; key: string }[]; useAccountDefender?: boolean; useSmsBotScore?: boolean; useSmsTollFraudProtection?: boolean; smsTollFraudManagedRules?: { startScore: number; action?: string }[] }; passwordPolicyConfig?: { enforcementState?: string; forceUpgradeOnSignin?: boolean; constraints?: { requireUppercase?: boolean; requireLowercase?: boolean; requireNonAlphanumeric?: boolean; requireNumeric?: boolean; minLength?: integer; maxLength?: integer } }; emailPrivacyConfig?: { enableImprovedEmailPrivacy?: boolean } }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ tenantId: string; displayName?: string; anonymousSignInEnabled?: boolean; emailSignInConfig?: { enabled: boolean; passwordRequired?: boolean }; testPhoneNumbers?: object; multiFactorConfig?: { state: string; factorIds?: string[]; providerConfigs?: { state: string; totpProviderConfig?: { adjacentIntervals?: integer } }[] }; smsRegionConfig?: {…}; recaptchaConfig?: { emailPasswordEnforcementState?: string; phoneEnforcementState?: string; managedRules?: { endScore: number; action?: string }[]; recaptchaKeys?: { type?: string; key: string }[]; useAccountDefender?: boolean; useSmsBotScore?: boolean; useSmsTollFraudProtection?: boolean; smsTollFraudManagedRules?: { startScore: number; action?: string }[] }; passwordPolicyConfig?: { enforcementState?: string; forceUpgradeOnSignin?: boolean; constraints?: { requireUppercase?: boolean; requireLowercase?: boolean; requireNonAlphanumeric?: boolean; requireNumeric?: boolean; minLength?: integer; maxLength?: integer } }; emailPrivacyConfig?: { enableImprovedEmailPrivacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-python.yaml at FirebaseAdminTenantManager.steps.0.action:
```yaml
kind: call
call: firebase.tenantManager.createTenant
input: >-
  ${{ "tenantOptions": { "displayName": input.tenantName, "emailSignInConfig": { "enabled": true,
  "passwordRequired": false } } }}
result: tenant
```

### extensionMethod backend:firebase.tenantManager.updateTenant
An extension method on the backend, called as `firebase.tenantManager.updateTenant`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tenantId: string; tenantOptions: { displayName?: string; emailSignInConfig?: { enabled: boolean; passwordRequired?: boolean }; anonymousSignInEnabled?: boolean; testPhoneNumbers?: object; multiFactorConfig?: { state: string; factorIds?: string[]; providerConfigs?: { state: string; totpProviderConfig?: { adjacentIntervals?: integer } }[] }; smsRegionConfig?: {…}; recaptchaConfig?: { emailPasswordEnforcementState?: string; phoneEnforcementState?: string; managedRules?: { endScore: number; action?: string }[]; recaptchaKeys?: { type?: string; key: string }[]; useAccountDefender?: boolean; useSmsBotScore?: boolean; useSmsTollFraudProtection?: boolean; smsTollFraudManagedRules?: { startScore: number; action?: string }[] }; passwordPolicyConfig?: { enforcementState?: string; forceUpgradeOnSignin?: boolean; constraints?: { requireUppercase?: boolean; requireLowercase?: boolean; requireNonAlphanumeric?: boolean; requireNumeric?: boolean; minLength?: integer; maxLength?: integer } }; emailPrivacyConfig?: { enableImprovedEmailPrivacy?: boolean } }; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ tenantId: string; displayName?: string; anonymousSignInEnabled?: boolean; emailSignInConfig?: { enabled: boolean; passwordRequired?: boolean }; testPhoneNumbers?: object; multiFactorConfig?: { state: string; factorIds?: string[]; providerConfigs?: { state: string; totpProviderConfig?: { adjacentIntervals?: integer } }[] }; smsRegionConfig?: {…}; recaptchaConfig?: { emailPasswordEnforcementState?: string; phoneEnforcementState?: string; managedRules?: { endScore: number; action?: string }[]; recaptchaKeys?: { type?: string; key: string }[]; useAccountDefender?: boolean; useSmsBotScore?: boolean; useSmsTollFraudProtection?: boolean; smsTollFraudManagedRules?: { startScore: number; action?: string }[] }; passwordPolicyConfig?: { enforcementState?: string; forceUpgradeOnSignin?: boolean; constraints?: { requireUppercase?: boolean; requireLowercase?: boolean; requireNonAlphanumeric?: boolean; requireNumeric?: boolean; minLength?: integer; maxLength?: integer } }; emailPrivacyConfig?: { enableImprovedEmailPrivacy?: boolean } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-go.yaml at FirebaseAdminTenantManager.steps.2.action:
```yaml
kind: call
call: firebase.tenantManager.updateTenant
input: >-
  ${{ "tenantId": tenant.tenantId, "tenantOptions": { "displayName": input.tenantName + "-v2",
  "emailSignInConfig": { "enabled": true, "passwordRequired": true } } }}
result: updatedTenant
```

### extensionMethod backend:firebase.tenantManager.deleteTenant
An extension method on the backend, called as `firebase.tenantManager.deleteTenant`.

#### Facts
Languages: every language of the target.

#### Fields
Input: {"kind":"inline","preview":"{ tenantId: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminTenantManager.steps.4.action:
```yaml
kind: call
call: firebase.tenantManager.deleteTenant
input: '${{ "tenantId": tenant.tenantId }}'
```

### extensionMethod backend:firebase.credential.applicationDefault
An extension method on the backend, called as `firebase.credential.applicationDefault`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ accessToken: string; expiresIn: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminCredential.steps.0.action:
```yaml
kind: call
call: firebase.credential.applicationDefault
input: ${{ }}
result: defaultCredential
```

### extensionMethod backend:firebase.credential.cert
An extension method on the backend, called as `firebase.credential.cert`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ serviceAccountPathOrObject: {…}; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ accessToken: string; expiresIn: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminCredential.steps.1.action:
```yaml
kind: call
call: firebase.credential.cert
input: '${{ "serviceAccountPathOrObject": input.serviceAccount }}'
result: certCredential
```

### extensionMethod backend:firebase.credential.refreshToken
An extension method on the backend, called as `firebase.credential.refreshToken`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ refreshTokenPathOrObject: {…}; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ accessToken: string; expiresIn: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminCredential.steps.2.action:
```yaml
kind: call
call: firebase.credential.refreshToken
input: '${{ "refreshTokenPathOrObject": input.refreshToken }}'
result: refreshCredential
```

### extensionMethod backend:firebase.app.getName
An extension method on the backend, called as `firebase.app.getName`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ name: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminCredential.steps.3.action:
```yaml
kind: call
call: firebase.app.getName
input: ${{ }}
result: appName
```

### extensionMethod backend:firebase.app.getOptions
An extension method on the backend, called as `firebase.app.getOptions`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"inline","preview":"{ databaseAuthVariableOverride?: {  }; databaseURL?: string; serviceAccountId?: string; storageBucket?: string; projectId?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminCredential.steps.4.action:
```yaml
kind: call
call: firebase.app.getOptions
input: ${{ }}
result: appOptions
```

### extensionMethod backend:firebase.installations.deleteInstallation
An extension method on the backend, called as `firebase.installations.deleteInstallation`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ fid: string; config?: { credential?: string; projectId?: string; databaseURL?: string; storageBucket?: string; serviceAccountId?: string; appName?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/admin-functions.yaml at FirebaseAdminHousekeeping.steps.0.action:
```yaml
kind: call
call: firebase.installations.deleteInstallation
input: '${{ "fid": input.installationFid }}'
```
