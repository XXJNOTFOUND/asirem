import app from 'flarum/admin/app';
import AdminPage from 'flarum/admin/components/AdminPage';
import getCategorizedExtensions from 'flarum/admin/utils/getCategorizedExtensions';
import classList from 'flarum/common/utils/classList';
import Icon from 'flarum/common/components/Icon';
import isExtensionEnabled from 'flarum/admin/utils/isExtensionEnabled';
import Link from 'flarum/common/components/Link';

export default class ExtensionsPage extends AdminPage {
  oninit(vnode) {
    super.oninit(vnode);

    this.extensions = app.categorizedExtensions || getCategorizedExtensions();
  }

  headerInfo() {
    return {
      className: 'ThemeBase-ExtensionsPage',
      icon: 'fas fa-puzzle-piece',
      title: app.translator.trans('ixiangpro-asirem.admin.extensions.title'),
      description: app.translator.trans('ixiangpro-asirem.admin.extensions.description'),
    };
  }

  content() {
    return (
      <div className="ThemeBase-ExtensionCategories">
        <div className="ThemeBase-ExtensionCategories-container">
          {Object.keys(this.extensions).map((category) => (
            <div className="ThemeBase-ExtensionCategory">
              <h3 className="ThemeBase-ExtensionCategory-title">
                {(app.categoryLabels && app.categoryLabels[category]) || app.translator.trans(`core.admin.nav.categories.${category}`)}
              </h3>
              <div className="ThemeBase-ExtensionCategory-container">
                {this.extensions[category].map((extension) => (
                  <Link
                    href={app.route('extension', { id: extension.id })}
                    className={classList('ThemeBase-Extension', {
                      'ThemeBase-Extension--colored': Boolean(extension.icon && extension.icon.backgroundColor),
                    })}
                    style={extension.icon && extension.icon.backgroundColor ? { '--color': extension.icon.backgroundColor } : {}}
                  >
                    <div className="ThemeBase-Extension-icon">
                      <span className="ExtensionListItem-icon ExtensionIcon" style={extension.icon}>
                        {extension.icon ? <Icon name={extension.icon.name} /> : null}
                      </span>
                    </div>
                    <div className="ThemeBase-Extension-content">
                      <div className="ThemeBase-Extension-title">
                        <div
                          className={['ExtensionListItem-Dot', 'ThemeBase-Extension-state', isExtensionEnabled(extension.id) ? 'enabled' : 'disabled'].join(
                            ' '
                          )}
                        ></div>
                        <div className="ThemeBase-Extension-title-value">{extension.extra['flarum-extension'].title}</div>
                      </div>
                      <div className="ThemeBase-Extension-details">
                        <div className="ThemeBase-Extension-package">{extension.name}</div>
                        <div className="ThemeBase-Extension-version">{extension.version}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
