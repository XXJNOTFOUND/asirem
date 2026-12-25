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

use Flarum\Foundation\Paths;
use Flarum\Frontend\Document;
use Flarum\Settings\SettingsRepositoryInterface;
use Illuminate\Filesystem\Filesystem;

class ExposeLaravelVersion
{
    public function __construct(
        protected Paths $paths,
        protected Filesystem $filesystem,
        protected SettingsRepositoryInterface $settings
    ) {
    }

    public function __invoke(Document $document): void
    {
        $installedPath = $this->paths->vendor.'/composer/installed.json';

        if (! $this->filesystem->exists($installedPath)) {
            return;
        }

        $lastComposerUpdate = $this->filesystem->lastModified($installedPath);
        $rawSavedVersion = $this->settings->get('ixiangpro-asirem.illuminateVersion');
        $savedVersion = is_string($rawSavedVersion) ? json_decode($rawSavedVersion, true) : null;

        if (! is_array($savedVersion)) {
            $savedVersion = [
                'value' => '',
                'lastComposerUpdate' => 0,
            ];
        }

        $value = (string) ($savedVersion['value'] ?? '');

        if ($lastComposerUpdate > (int) ($savedVersion['lastComposerUpdate'] ?? 0)) {
            $installed = json_decode($this->filesystem->get($installedPath), true);
            $packages = $installed['packages'] ?? $installed;

            if (is_array($packages)) {
                $matches = array_filter($packages, function (mixed $package): bool {
                    return is_array($package) && ($package['name'] ?? null) === 'illuminate/container';
                });

                $illuminate = end($matches);

                if (is_array($illuminate) && ! empty($illuminate['version'])) {
                    $value = (string) $illuminate['version'];

                    $this->settings->set(
                        'ixiangpro-asirem.illuminateVersion',
                        json_encode(compact('value', 'lastComposerUpdate'))
                    );
                }
            }
        }

        if ($value !== '') {
            $document->payload['illuminateVersion'] = $value;
        }
    }
}
