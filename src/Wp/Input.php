<?php

// SPDX-License-Identifier: AGPL-3.0-or-later

declare(strict_types=1);

namespace WooDynamicCollections\Wp;

use WooDynamicCollections\Read;

/** Untrusted request input, unslashed, read with a type at the boundary. */
final readonly class Input
{
    /** @param array<array-key, mixed> $values */
    private function __construct(private array $values) {}

    public static function post(): self
    {
        return new self(Read::array(wp_unslash($_POST)));
    }

    public static function query(): self
    {
        return new self(Read::array(wp_unslash($_GET)));
    }

    public function text(string $key): string
    {
        return sanitize_text_field(Read::scalar($this->values[$key] ?? null) ?? '');
    }

    /**
     * A list of submitted rows (e.g. name="rules[0][column]"), each a map of scalar fields as strings.
     *
     * @return list<array<string, string>>
     */
    public function rows(string $key): array
    {
        return array_values(array_map(Read::strings(...), array_filter(Read::array($this->values[$key] ?? null), is_array(...))));
    }
}
