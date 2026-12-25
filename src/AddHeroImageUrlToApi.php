<?php

/*
 * This file is part of ixiangpro/asirem.
 * Based on afrux/asirem (c) 2021 Sami Ilyes Mazouz.
 *
 * For the full copyright and license information, please view the
 * LICENSE.md
 * file that was distributed with this source code.
 */

namespace IXiangPro\Asirem;

use Flarum\Settings\SettingsRepositoryInterface;
use Illuminate\Contracts\Filesystem\Cloud;
use Illuminate\Contracts\Filesystem\Factory;
use Illuminate\Contracts\Filesystem\Filesystem;

class AddHeroImageUrlToApi
{
    /**
     * @var Filesystem&Cloud
     */
    protected Filesystem $uploadDir;

    public function __construct(
        protected SettingsRepositoryInterface $settings,
        Factory $filesystemFactory
    ) {
        $this->uploadDir = $filesystemFactory->disk('flarum-assets');
    }

    public function __invoke(mixed $value = null): ?string
    {
        $logoPath = is_string($value) && $value !== ''
            ? $value
            : $this->settings->get('ixiangpro-asirem.hero_banner');

        return is_string($logoPath) && $logoPath !== ''
            ? $this->uploadDir->url($logoPath)
            : null;
    }
}
