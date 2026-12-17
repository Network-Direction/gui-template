# TSX and TS Comment Guide

## Guidelines

Code should make sense by its flow.

Use comments to explain why something has been done, not what the code does.

When workarounds are needed (eg, something for a specific browser), use single line comments.

</br></br>

## Top of File

Starts with 'atom', 'molecule', etc, so they're easily recognisable when opened.

Use the `@fileoverview` JSDoc to provide a brief description of the file. Place this as the first line in a multiline comment. Additional lines can provide more detail.

Add `@exports` for all explicit exports

Named imports are preferred to default imports. For example `import { Something } from ...`

</br></br>

---

## Variable and Function Names

Function names should be clear. Clear names are preferred to comments.

Use explicit function exports rather than default exports.

Function comments are multiline, and include a brief description of the function at the top. `@param` and `@return` may be useful, but omit if not needed.

Do not include `@returns` for every standard react/html object, as it is clear what these are for.

</br></br>

---

## Additional JSDoc

For external references, use `@see`.

When there is future work, use `@todo`. Avoid unnecessary `@todo` comments.

Interfaces and types should include comments within, to help with IDE hints.

</br></br>
