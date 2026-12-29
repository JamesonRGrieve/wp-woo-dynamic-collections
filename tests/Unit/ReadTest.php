<?php

// SPDX-License-Identifier: AGPL-3.0-or-later

declare(strict_types=1);

namespace WooDynamicCollections\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WooDynamicCollections\Read;

final class ReadTest extends TestCase
{
    public function testOnlyTextIsAString(): void
    {
        self::assertSame('a', Read::string('a'));
        self::assertNull(Read::string(7));
    }

    public function testAScalarIsReadAsText(): void
    {
        self::assertSame('7', Read::scalar(7));
        self::assertSame('1', Read::scalar(true));
        self::assertNull(Read::scalar(['a']));
        self::assertNull(Read::scalar(null));
    }

    public function testAnythingButAnArrayIsEmpty(): void
    {
        self::assertSame(['a' => 1], Read::array(['a' => 1]));
        self::assertSame([], Read::array('a'));
    }

    public function testNamedScalarsAreKept(): void
    {
        self::assertSame(['a' => '1', 'b' => ''], Read::strings(['a' => 1, 'b' => '', 'c' => [], 3 => 'x']));
        self::assertSame([], Read::strings('a'));
    }
}
