# Security Specification - AI Health OS

## Data Invariants
1. A user can only access their own profile, meals, exercises, groceries, and pantry items.
2. Every document must have a `userId` field that matches the creator's UID.
3. Meal `phase` must be one of ["Start", "Middle", "End"].
4. Pantry `status` must be one of ["In stock", "Low", "Use first"].
5. Timestamps (`createdAt`, `updatedAt`) must be set by the server.

## The "Dirty Dozen" Payloads
1. User A tries to read User B's profile.
2. User A tries to create a meal for User B (setting `userId` to User B's UID).
3. User A tries to update User B's grocery list.
4. User tries to create a meal with a 2MB name.
5. User tries to create a meal with an invalid `phase` (e.g. "Post-Workout").
6. User tries to update their own `email` after creation (if we decide it's immutable).
7. User tries to update a meal's `createdAt` timestamp.
8. User tries to delete another user's exercise.
9. User tries to list all meals in the system without a `userId` filter.
10. User tries to inject a script tag into a grocery item name.
11. User tries to create a pantry item with status "Expiring" (not in enum).
12. User tries to put 10,000 ingredients in a meal (Denial of Wallet).

## Test Runner Logic (Conceptual)
1. `get(users/userB)` -> DENIED for userA.
2. `create(users/userB/meals/meal1, {userId: userB})` -> DENIED for userA.
3. `update(users/userB/groceries/item1, {checked: true})` -> DENIED for userA.
4. `create(users/userA/meals/meal1, {name: "A".repeat(1000001)})` -> DENIED (size check).
5. `list(users/userB/meals)` -> DENIED for userA.
