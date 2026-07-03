'use strict';

/** Format a price given in cents as a dollar label, e.g. 250 -> "$2.50". */
function priceLabel(cents) {
  return '$' + cents.toFixed(2);
}

module.exports = { priceLabel };
