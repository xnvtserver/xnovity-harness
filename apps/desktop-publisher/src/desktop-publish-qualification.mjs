/** Explain why retained debugging packages cannot enter either publication environment. */

/**
 * Return rebuilding instructions for debugging packages.
 * @param {string} qualification Recorded package qualification.
 * @returns {string | undefined} Diagnostic, or undefined for a non-debugging qualification.
 */
export function desktopPublishQualificationError(qualification) {
  const remedy = qualification === 'unsigned'
    ? 'This package is unsigned (unsigned). Rebuild the Windows package with signing=signed. '
    : qualification === 'unnotarized'
      ? 'This package skipped notarization (unnotarized). Rebuild the macOS package without Skip notarization, then complete notarization and stapling. '
      : undefined
  return remedy && `desktop publish: ${remedy}This artifact is for internal debugging only. It cannot be published to test or production or used for automatic updates. After a successful build, publish using the new run ID / attempt; rerunning this publish job will not work.`
}
