import app from 'flarum/admin/app';
import { extend, override } from 'flarum/common/extend';
import StatusWidget from 'flarum/admin/components/StatusWidget';
import StatusWidgetItem from 'flarum/admin/components/StatusWidgetItem';
import HeaderSecondary from 'flarum/admin/components/HeaderSecondary';
import AdminHeader from 'flarum/admin/components/AdminHeader';
import FlarumExtensionPage from 'flarum/admin/components/ExtensionPage';
import UserListPage from 'flarum/admin/components/UserListPage';
import PermissionGrid from 'flarum/admin/components/PermissionGrid';
import AdminNav from 'flarum/admin/components/AdminNav';
import DashboardPage from 'flarum/admin/components/DashboardPage';
import SelectDropdown from 'flarum/common/components/SelectDropdown';
import LinkButton from 'flarum/common/components/LinkButton';
import Navigation from 'flarum/common/components/Navigation';
import Dropdown from 'flarum/common/components/Dropdown';
import Button from 'flarum/common/components/Button';
import Icon from 'flarum/common/components/Icon';
import Avatar from 'flarum/common/components/Avatar';
import UploadImageButton from 'flarum/common/components/UploadImageButton';
import classList from 'flarum/common/utils/classList';
import extractText from 'flarum/common/utils/extractText';
import username from 'flarum/common/helpers/username';

import EditFooterLinksModal from './components/EditFooterLinksModal';
import ExtensionsPage from './components/ExtensionsPage';

app.initializers.add(
  'ixiangpro-asirem',
  () => {
    app.registry
      .for('ixiangpro-asirem')
      .registerSetting(() => {
        return (
          <div className="Form-group HeroImageForm">
            <label for="ixiangpro-asirem.hero_banner">{app.translator.trans('ixiangpro-asirem.admin.settings.hero_banner')}</label>
            <UploadImageButton
              name="ixiangpro_banner"
              routePath="ixiangpro_banner"
              value={app.data.settings['ixiangpro-asirem.hero_banner']}
              url={app.forum.attribute('ixiangproHeroBanner')}
            />
          </div>
        );
      })
      .registerSetting({
        setting: 'ixiangpro-asirem.hero_banner_position',
        type: 'text',
        label: app.translator.trans('ixiangpro-asirem.admin.settings.hero_banner_position'),
      })
      .registerSetting(function () {
        return (
          <div className="Form-group">
            <label>{app.translator.trans('ixiangpro-asirem.admin.settings.footer_description')}</label>
            <textarea className="FormControl" bidi={this.setting('ixiangpro-asirem.footer_description')} />
          </div>
        );
      })
      .registerSetting(() => (
        <div className="Form-group">
          <label>{app.translator.trans('ixiangpro-asirem.admin.settings.edit_footer_links')}</label>
          <Button className="Button" onclick={() => app.modal.show(EditFooterLinksModal)}>
            {app.translator.trans('ixiangpro-asirem.admin.settings.edit_footer_links')}
          </Button>
        </div>
      ))
      .registerSetting({
        setting: 'ixiangpro-asirem.footer_bottom_line',
        type: 'text',
        label: app.translator.trans('ixiangpro-asirem.admin.settings.footer_bottom_line'),
      });

    // Extensions page & navigation
    app.routes['extensions'] = {
      path: '/extensions',
      component: ExtensionsPage,
    };

    override(AdminNav.prototype, 'view', function () {
      const items = this.items();

      items.remove('search');
      items.remove('category-core');

      items.add(
        'extensions',
        <LinkButton
          href={app.route('extensions')}
          icon="fas fa-puzzle-piece"
          title={app.translator.trans('ixiangpro-asirem.admin.extensions.title')}
          active={['extension', 'extensions'].includes(app.current.data.routeName)}
        >
          <span>{app.translator.trans('ixiangpro-asirem.admin.extensions.title')}</span>
          {app.current.data.extension ? <span className="ThemeBase-extensions-nav-current">{app.current.data.extension}</span> : null}
        </LinkButton>
      );

      return (
        <SelectDropdown className="AdminNav App-titleControl AdminNav-Main" buttonClassName="Button">
          {items.toArray()}
        </SelectDropdown>
      );
    });

    extend(DashboardPage.prototype, 'availableWidgets', (items) => {
      items.remove('extensions');
    });

    extend(Navigation.prototype, 'getBackButton', function (button) {
      if (!button?.attrs) return;

      button.attrs.className = (button.attrs.className || '').replace('Button--icon', '').trim();

      if (app.current.data.routeName === 'extension') {
        button.attrs.href = app.route('extensions');
        delete button.attrs.onclick;
        button.children = app.translator.trans('ixiangpro-asirem.admin.extensions.title');
      } else {
        button.children = app.translator.trans('ixiangpro-asirem.admin.header.go_back');
      }
    });

    // Track active extension title for sidebar label without replacing Flarum 2.0 ExtensionPage
    extend(FlarumExtensionPage.prototype, 'oninit', function () {
      if (this.extension?.extra?.['flarum-extension']?.title) {
        app.current.data.extension = this.extension.extra['flarum-extension'].title;
      }
    });

    extend(FlarumExtensionPage.prototype, 'onremove', function () {
      app.current.data.extension = null;
    });

    // StatusWidget: keep Flarum 2.0 StatusWidgetItem structure and move tools dropdown to AdminHeader
    override(StatusWidget.prototype, 'className', (original) => `${original()} ThemeBase-StatusWidget`);

    extend(StatusWidget.prototype, 'items', function (items) {
      items.remove('tools');

      if (app.data.illuminateVersion) {
        items.add(
          'version-laravel',
          <StatusWidgetItem label="Laravel" value={app.data.illuminateVersion.replace(/^v/, '')} icon="fab fa-laravel" />,
          85
        );
      }
    });

    // AdminHeader: preserve Flarum 2.0 tools dropdown actions on DashboardPage
    override(AdminHeader.prototype, 'view', function (original, vnode) {
      let controls = null;

      if (this.attrs.className === 'DashboardPage-header') {
        controls = (
          <Dropdown
            label={app.translator.trans('core.admin.dashboard.tools_button')}
            icon="fas fa-cog"
            buttonClassName="Button"
            menuClassName="Dropdown-menu--right"
          >
            {StatusWidget.prototype.toolsItems().toArray()}
          </Dropdown>
        );
      }

      return (
        <div className={classList('ThemeBase-AdminHeader', this.attrs.className)}>
          <div className="container ThemeBase-AdminHeader-container">
            <div className="ThemeBase-AdminHeader-icon">
              <Icon name={this.attrs.icon} />
            </div>
            <div className="ThemeBase-AdminHeader-info">
              <h2 className="ThemeBase-AdminHeader-title">{vnode.children}</h2>
              <div className="ThemeBase-AdminHeader-description">{this.attrs.description}</div>
            </div>
            {controls ? <div className="ThemeBase-AdminHeader-controls">{controls}</div> : null}
          </div>
        </div>
      );
    });

    // UserListPage: adapt cleanly to Flarum 2.0 columns and components
    extend(UserListPage.prototype, 'columns', (columns) => {
      columns.add(
        'avatar',
        {
          name: <Icon name="fas fa-user-circle" />,
          content: (user) => <Avatar user={user} className="UserListPage-grid-avatar" />,
        },
        95
      );

      if (columns.has('username')) {
        columns.setContent('username', {
          name: app.translator.trans('core.admin.users.grid.columns.username.title'),
          content: (user) => {
            const rawUsername = user.username();

            if (rawUsername === user.displayName()) {
              return rawUsername;
            }

            return [rawUsername, ' (', username(user), ')'];
          },
        });
      }

      if (columns.has('joinDate')) {
        const joinDate = columns.get('joinDate');
        joinDate.name = [<Icon name="fas fa-clock" />, ' ', joinDate.name];
      }

      if (columns.has('emailAddress')) {
        const emailAddress = columns.get('emailAddress');
        emailAddress.name = [<Icon name="far fa-envelope" />, ' ', emailAddress.name];
      }

      columns.add(
        'profileLink',
        {
          name: '',
          content: (user) => (
            <a className="Button Button--icon UserList-profileLinkBtn" href={`${app.forum.attribute('baseUrl')}/u/${user.slug()}`}>
              <Icon name="fas fa-link" />
            </a>
          ),
        },
        -80
      );
    });

    extend(UserListPage.prototype, ['oncreate', 'onupdate'], function () {
      this.$('.UserList-emailIconBtn').removeClass('Button--text');
    });

    extend(UserListPage.prototype, 'headerItems', function (items) {
      if (items.has('totalUsers')) {
        const total = app.data?.modelStatistics?.users?.total ?? this.userCount ?? 0;
        const label = extractText(app.translator.trans('core.admin.users.total_users', { count: '' }))
          .replace(/[:：]\s*$/, '')
          .trim();

        items.replace(
          'totalUsers',
          <div className="UserListPage-stat-container">
            <div className="UserListPage-totalUsers UserListPage-stat">
              <div className="UserListPage-stat-value">{total}</div>
              <div className="UserListPage-stat-key">{label}</div>
            </div>
          </div>
        );
      }
    });

    // HeaderSecondary
    extend(HeaderSecondary.prototype, 'items', (items) => {
      if (items.has('help') && items.get('help')?.attrs) {
        items.get('help').attrs.className = 'Button Button--link';
      }
    });

    // PermissionGrid overflow wrapper
    override(PermissionGrid.prototype, 'view', function (original, vnode) {
      return <div className="PermissionsPage-permissions-overflow">{original(vnode)}</div>;
    });

    extend(PermissionGrid.prototype, ['oncreate', 'onupdate'], function () {
      this.$('.PermissionGrid-child .Button--text').removeClass('Button--text');
    });
  },
  -999999
);
