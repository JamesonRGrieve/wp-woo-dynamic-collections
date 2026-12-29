<?php

// SPDX-License-Identifier: AGPL-3.0-or-later

/*
 * For Psalm alone, over php-stubs/woocommerce-stubs: WooCommerce documents these as text, but each passes through a
 * filter whose answer it returns as it is, and other plugins answer with numbers.
 */

class WC_Product extends WC_Abstract_Legacy_Product
{
    /**
     * @param string $context
     *
     * @return string|int|float
     */
    public function get_price($context = 'view') {}

    /**
     * @param string $context
     *
     * @return string|int|float
     */
    public function get_regular_price($context = 'view') {}

    /**
     * @param string $context
     *
     * @return string|int|float
     */
    public function get_weight($context = 'view') {}
}
