import { validateGalaDocument } from '@rathnasgala2/schemas';

/**
 * The skip reason for a theme whose composition the installed
 * `@rathnasgala2/schemas` does not admit yet (the Reader composition needs
 * 3.69.0), or `false` when it is admitted. A theme is never skipped for any
 * other reason.
 *
 * @param {Record<string, string>} composition a theme definition's composition
 * @returns {string | false} the skip reason, or false
 */
export function compositionSkip(composition) {
  const { valid } = validateGalaDocument(
    'urn:gala:schema:template-composition:2.0.0',
    {
      schemaId: 'urn:gala:schema:template-composition:2.0.0',
      schemaVersion: '2.0.0',
      ...composition,
    },
  );
  return valid
    ? false
    : `the installed @rathnasgala2/schemas does not admit the ${composition.profile} composition yet (needs 3.69.0)`;
}
