<?php

/*
 * This file is part of ixiangpro/asirem.
 * Based on afrux/asirem (c) 2021 Sami Ilyes Mazouz.
 *
 * For the full copyright and license information, please view the
 * LICENSE.md
 * file that was distributed with this source code.
 */

namespace IXiangPro\Asirem\Api\Controller;

use Flarum\Api\Controller\AbstractDeleteController;
use Flarum\Http\RequestUtil;
use Flarum\Settings\SettingsRepositoryInterface;
use Illuminate\Contracts\Filesystem\Factory;
use Illuminate\Contracts\Filesystem\Filesystem;
use Psr\Http\Message\ServerRequestInterface;

class DeleteHeroImageController extends AbstractDeleteController
{
    protected Filesystem $uploadDir;

    public function __construct(
        protected SettingsRepositoryInterface $settings,
        Factory $filesystemFactory
    ) {
        $this->uploadDir = $filesystemFactory->disk('flarum-assets');
    }

    protected function delete(ServerRequestInterface $request): void
    {
        RequestUtil::getActor($request)->assertAdmin();

        $path = $this->settings->get('ixiangpro-asirem.hero_banner');

        $this->settings->set('ixiangpro-asirem.hero_banner', null);

        if (is_string($path) && $path !== '' && $this->uploadDir->exists($path)) {
            $this->uploadDir->delete($path);
        }
    }
}
