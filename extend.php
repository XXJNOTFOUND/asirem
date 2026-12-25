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

use Flarum\Extend;
use Flarum\Frontend\Document;
use IXiangPro\Asirem\Api\Controller\DeleteHeroImageController;
use IXiangPro\Asirem\Api\Controller\UploadHeroImageController;

return [
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/js/dist/forum.js')
        ->css(__DIR__.'/less/forum.less')
        ->content(function (Document $document): void {
            $document->layoutView = 'ixiangpro-asirem::frontend.forum';
        }),

    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js')
        ->css(__DIR__.'/less/admin.less')
        ->content(ExposeLaravelVersion::class)
        ->content(function (Document $document): void {
            $document->layoutView = 'ixiangpro-asirem::frontend.admin';
        }),

    (new Extend\Routes('api'))
        ->post('/ixiangpro_banner', 'ixiangpro-asirem.banner.upload', UploadHeroImageController::class)
        ->delete('/ixiangpro_banner', 'ixiangpro-asirem.banner.remove', DeleteHeroImageController::class),

    (new Extend\Settings)
        ->serializeToForum('ixiangpro-asirem.footerDescription', 'ixiangpro-asirem.footer_description')
        ->serializeToForum('ixiangpro-asirem.footerBottomLine', 'ixiangpro-asirem.footer_bottom_line')
        ->serializeToForum('ixiangpro-asirem.footerLinks', 'ixiangpro-asirem.footer_links', function (mixed $value): array {
            if (! is_string($value) || $value === '') {
                return [];
            }

            $decoded = json_decode($value, true);

            return is_array($decoded) ? $decoded : [];
        })
        ->serializeToForum('ixiangproHeroBanner', 'ixiangpro-asirem.hero_banner', AddHeroImageUrlToApi::class)
        ->serializeToForum('ixiangproHeroBannerPosition', 'ixiangpro-asirem.hero_banner_position'),

    (new Extend\View)
        ->namespace('ixiangpro-asirem', __DIR__.'/views'),

    new Extend\Locales(__DIR__.'/locale'),
];
