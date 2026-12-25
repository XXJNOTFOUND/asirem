import app from 'flarum/forum/app';
import { extend, override } from 'flarum/common/extend';
import DiscussionListItem from 'flarum/forum/components/DiscussionListItem';
import WelcomeHero from 'flarum/forum/components/WelcomeHero';
import ForumFooter from 'flarum/forum/components/Footer';
import { truncate } from 'flarum/common/utils/string';

import Footer from './components/Footer';
import applyTagsPageOverrides from './components/TagsPage';

app.initializers.add('ixiangpro-asirem', () => {
  extend(DiscussionListItem.prototype, 'elementAttrs', function (attrs) {
    const discussion = this.attrs.discussion;
    const tags = typeof discussion.tags === 'function' ? discussion.tags() : null;

    if (tags && tags[0] && tags[0].color()) {
      attrs.style = {
        ...(attrs.style || {}),
        '--tag-color': tags[0].color(),
      };
    }

    if (discussion.isUnread()) {
      attrs.className = `${attrs.className || ''} DiscussionListItem--unread`.trim();
    }
  });

  extend(DiscussionListItem.prototype, 'infoItems', function (items) {
    if (!items.has('excerpt')) {
      const firstPost = this.attrs.discussion.firstPost();

      if (firstPost) {
        const excerpt = truncate(firstPost.contentPlain() ?? '', 175);

        items.add('excerpt', <div>{excerpt}</div>, -100);
      }
    }
  });

  extend(WelcomeHero.prototype, 'view', function (vdom) {
    const banner = app.forum.attribute('ixiangproHeroBanner');

    if (!banner || !(vdom && typeof vdom === 'object' && 'attrs' in vdom)) {
      return;
    }

    vdom.attrs.className = `${vdom.attrs.className || ''} Hero--banner`.trim();
    vdom.attrs.style = {
      ...(vdom.attrs.style || {}),
      '--banner-url': `url("${banner}")`,
    };

    const position = app.forum.attribute('ixiangproHeroBannerPosition');
    if (position) {
      vdom.attrs.style['--banner-position'] = position;
    }
  });

  override(ForumFooter.prototype, 'view', function (original) {
    const hasCustomFooter =
      (Array.isArray(app.forum.attribute('ixiangpro-asirem.footerLinks')) && app.forum.attribute('ixiangpro-asirem.footerLinks').length > 0) ||
      Boolean(app.forum.attribute('ixiangpro-asirem.footerDescription')) ||
      Boolean(app.forum.attribute('ixiangpro-asirem.footerBottomLine'));

    if (!hasCustomFooter) {
      return original();
    }

    return <Footer />;
  });

  if ('flarum-tags' in flarum.extensions) {
    flarum.reg.onLoad('flarum-tags', 'forum/components/TagsPage', (TagsPage) => {
      applyTagsPageOverrides(TagsPage);
    });
  }
});
