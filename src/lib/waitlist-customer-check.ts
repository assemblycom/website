/**
 * Whether this email already belongs to an Assembly customer, for the waitlist's
 * "Existing Assembly customer" checkbox.
 *
 * PENDING: which user database to check has not been decided, so this answers
 * "don't know" (null) and the checkbox is left unticked. The signup route sets
 * the box only when this returns true, so wiring the real lookup is a change to
 * this one function and nothing else.
 *
 * TODO(waitlist): pending an answer on which user DB to check. Return true or
 * false once it is decided. Throwing is safe: the route treats an error like
 * null and still records the signup.
 */
export async function isExistingAssemblyCustomer(
  email: string,
): Promise<boolean | null> {
  void email;
  return null;
}
