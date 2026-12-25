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

use Flarum\Api\Controller\UploadImageController;
use Intervention\Image\Interfaces\EncodedImageInterface;
use Psr\Http\Message\StreamInterface;
use Psr\Http\Message\UploadedFileInterface;

class UploadHeroImageController extends UploadImageController
{
    protected string $filePathSettingKey = 'ixiangpro-asirem.hero_banner';

    protected string $filenamePrefix = 'ixiangpro_banner';

    protected string $fileExtension = 'png';

    protected function makeImage(UploadedFileInterface $file): EncodedImageInterface|StreamInterface|string
    {
        $uri = $file->getStream()->getMetadata('uri');
        $source = is_string($uri) && $uri !== '' ? $uri : (string) $file->getStream();

        return $this->imageManager->read($source)->toPng();
    }
}
