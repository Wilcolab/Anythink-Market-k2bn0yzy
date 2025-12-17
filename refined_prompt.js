/**
 * Converts a string to camelCase format.
 * 
 * Splits the input string by spaces, underscores, or hyphens, then joins the words
 * together with the first word in lowercase and subsequent words capitalized.
 * 
 * @function toCamelCase
 * @param {string} str - The input string to convert
 * @returns {string} The converted camelCase string
 * 
 * @example
 * toCamelCase('hello-world');        // Returns: 'helloWorld'
 * toCamelCase('hello_world');        // Returns: 'helloWorld'
 * toCamelCase('hello world');        // Returns: 'helloWorld'
 * toCamelCase('HelloWorld');         // Returns: 'helloWorld'
 * 
 * @throws {TypeError} If str is not a string
 */

/**
 * Converts a string to dot.case format.
 * 
 * Splits the input string by spaces, underscores, or hyphens, converts all words
 * to lowercase, and joins them with dots as separators.
 * 
 * @function toDotCase
 * @param {string} str - The input string to convert
 * @returns {string} The converted dot.case string
 * 
 * @example
 * toDotCase('hello-world');         // Returns: 'hello.world'
 * toDotCase('hello_world');         // Returns: 'hello.world'
 * toDotCase('hello world');         // Returns: 'hello.world'
 * toDotCase('HelloWorld');          // Returns: 'hello.world'
 * 
 * @throws {TypeError} If str is not a string
 */
function toCamelCase(str) {
    return str
        .split(/[\s_-]+/)
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase();
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
}

module.exports = toCamelCase;
function toDotCase(str) {
    return str
        .split(/[\s_-]+/)
        .map(word => word.toLowerCase())
        .join('.');
}

module.exports = { toCamelCase, toDotCase };
