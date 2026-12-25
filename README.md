<p align="center">
<img src="https://lh3.googleusercontent.com/-CDid7LgrH-M/YNn460wKUMI/AAAAAAAAFdY/ttAl_XT055QzWO9bEWKPbzWBPzhPUg1UwCLcBGAsYHQ/s16000/asirem.png" alt="asirem_logo">
<h1 align="center">Asirem (Flarum 2.0)</h1>
<p align="center">
<img alt="License" src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square"> <a href="https://www.buymeacoffee.com/sycho"><img alt="donate to original author" src="https://img.shields.io/badge/donate%20(original%20author)-buy%20me%20a%20coffee-%23ffde39?style=flat-square"></a>
</p>
<p align="center">
The weird <a href="https://flarum.org">Flarum</a> theme made with potatoes as fuel, originally by <a href="https://github.com/afrux">Afrux</a> (Sami Mazouz).<br>
Adapted for Flarum 2.0 as <code>ixiangpro/asirem</code> by <strong>iXiangPro</strong> (with shared styles &amp; logic from <a href="https://github.com/afrux/flarum-theme-base">afrux/flarum-theme-base</a> inlined and updated).
</p>
<p align="center">
<img width="50%" src="https://lh3.googleusercontent.com/-N4b-Oqq18To/YNno5ZmnmGI/AAAAAAAAFdA/49F0UzmZFecHv7baBQTtM6a_JO5n7s_dwCLcBGAsYHQ/s16000/Dark_Dashboard_Front.png" alt="asirem_theme_dashboard_screenshot_1"><img width="50%" src="https://lh3.googleusercontent.com/-edU2_P66Vlo/YNnpaU1yjVI/AAAAAAAAFdI/LzAB9qdLbGMGWFzyyovTow770r8b8Fw7wCLcBGAsYHQ/s16000/Light_Dashboard_Front.png" alt="asirem_theme_dashboard_screenshot_2">
<img src="https://lh3.googleusercontent.com/-qhKeJv4373Y/YNnqrVK6MlI/AAAAAAAAFdQ/pcRH7ZobQdMJYiIQ2HTyjJnZpXqUHMg6QCLcBGAsYHQ/s16000/Screenshot%2Bfrom%2B2021-06-27%2B22-57-32.png" alt="asirem_theme_forum_screenshot_1">
</p>

### Installation (Flarum 2.0)

#### Option 1: From GitHub Repository

```sh
composer config repositories.ixiangpro-asirem vcs https://github.com/XXJNOTFOUND/asirem
composer require ixiangpro/asirem:dev-main -W
php flarum cache:clear
php flarum assets:publish
```

#### Option 2: From Local Path Repository

1. Extract this package to `packages/ixiangpro/asirem` inside your Flarum 2.0 root directory.
2. Run:

```sh
composer config repositories.ixiangpro-asirem path packages/ixiangpro/asirem
composer require ixiangpro/asirem:@dev -W
php flarum cache:clear
php flarum assets:publish
```

Then open the **Flarum Admin Dashboard** and enable **Asirem** under Extensions.

### Updating

```sh
composer update ixiangpro/asirem -W
php flarum cache:clear
php flarum assets:publish
```

### Credits &amp; Attribution

This project is a Flarum 2.0 compatibility fork distributed under the original **MIT License**.

- **Original Theme**: [afrux/asirem](https://github.com/afrux/asirem) by **Sami Mazouz** (Sycho / Afrux)
- **Original Theme Base**: [afrux/flarum-theme-base](https://github.com/afrux/flarum-theme-base) (inlined and updated for Flarum 2.0)
- **Original Discuss Thread**: [discuss.flarum.org/d/27939-asirem-theme](https://discuss.flarum.org/d/27939-asirem-theme)
- **Support Original Author**: [Buy Me a Coffee](https://www.buymeacoffee.com/sycho)
- **Flarum 2.0 Adaptation**: **iXiangPro** ([XXJNOTFOUND/asirem](https://github.com/XXJNOTFOUND/asirem))
