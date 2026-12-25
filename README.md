<p align="center">
<img src="https://lh3.googleusercontent.com/-CDid7LgrH-M/YNn460wKUMI/AAAAAAAAFdY/ttAl_XT055QzWO9bEWKPbzWBPzhPUg1UwCLcBGAsYHQ/s16000/asirem.png" alt="asirem_logo">
<h1 align="center">Asirem (Flarum 2.0)</h1>
<p align="center">
<img alt="License" src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square">
</p>
<p align="center">
Asirem theme adapted for <a href="https://flarum.org">Flarum 2.0</a>, maintained by <strong>iXiangPro</strong> (based on <a href="https://github.com/afrux/asirem">afrux/asirem</a>).
</p>

### Installation (Local Path Repository)

1. Extract this package to `packages/ixiangpro/asirem` inside your Flarum 2.0 root directory.
2. Add the path repository to your Flarum `composer.json`:

```sh
composer config repositories.ixiangpro-asirem path packages/ixiangpro/asirem
```

3. Require the package and clear cache:

```sh
composer require "ixiangpro/asirem:@dev" -W
php flarum cache:clear
php flarum assets:publish
```

4. Open the Flarum Admin Dashboard and enable **Asirem** under Extensions.

### Credits

- Maintained for Flarum 2.0 by **iXiangPro**
- Original theme by Sami Mazouz ([afrux/asirem](https://github.com/afrux/asirem))
