function toKebabCase(input) {
    // Step 1: Validate the input
    if (input === null || input === undefined || typeof input !== 'string' || input.trim() === '') {
        throw new Error('Input must be a non-empty string');
    }

    // Step 2: Normalize the input
    // Trim whitespace, convert to lowercase, and replace separators with hyphens
    let normalized = input
        .trim()
        .toLowerCase()
        // Replace camelCase boundaries (lowercase followed by uppercase) with hyphen
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        // Replace spaces, underscores, and multiple hyphens with single hyphen
        .replace(/[\s_]+/g, '-')
        .replace(/-+/g, '-');

    // Step 3: Remove non-alphanumeric characters except hyphens
    normalized = normalized.replace(/[^a-z0-9-]/g, '');

    // Step 4: Ensure valid kebab-case (no leading/trailing hyphens)
    normalized = normalized.replace(/^-+|-+$/g, '');

    return normalized;
}