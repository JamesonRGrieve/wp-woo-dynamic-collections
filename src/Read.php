<?php

// SPDX-License-Identifier: AGPL-3.0-or-later

declare(strict_types=1);

namespace WooDynamicCollections;

/** Reads a value of unknown type (stored meta, a filter's answer, a request) as the type it should have. */
final class Read
{
    public static function string(mixed $value): ?string
    {
        return is_string($value) ? $value : null;
    }

    /** Text, or a number, true or false as PHP writes them; null for anything else. */
    public static function scalar(mixed $value): ?string
    {
        return is_scalar($value) ? (string) $value : null;
    }

    /** @return array<array-key, mixed> the array, or an empty one */
    public static function array(mixed $value): array
    {
        return is_array($value) ? $value : [];
    }

    /** @return array<string, string> the scalar values that have a name */
    public static function strings(mixed $value): array
    {
        $named = [];
        foreach (array_map(self::scalar(...), self::array($value)) as $name => $text) {
            if (is_string($name) && $text !== null) {
                $named[$name] = $text;
            }
        }

        return $named;
    }
}
