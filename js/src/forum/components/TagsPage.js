import app from 'flarum/forum/app';
import { override } from 'flarum/common/extend';
import Link from 'flarum/common/components/Link';
import humanTime from 'flarum/common/helpers/humanTime';
import textContrastClass from 'flarum/common/helpers/textContrastClass';
import classList from 'flarum/common/utils/classList';

export default function applyTagsPageOverrides(TagsPage) {
  override(TagsPage.prototype, 'tagTileListView', function (original, pinned) {
    return <ul className="Asirem-TagTiles">{pinned.map(this.tagTileView.bind(this))}</ul>;
  });

  override(TagsPage.prototype, 'tagTileView', function (original, tag) {
    const tagIcon = flarum.reg.checkModule('flarum-tags', 'common/helpers/tagIcon');
    const sortTags = flarum.reg.checkModule('flarum-tags', 'common/utils/sortTags');

    const lastPostedDiscussion = tag.lastPostedDiscussion();
    const rawChildren = tag.children() || [];
    const children = sortTags ? sortTags(rawChildren) : rawChildren;
    const tagIconNode = tagIcon ? tagIcon(tag, {}, { useColor: false }) : null;

    if (tagIconNode && tagIconNode.attrs && tagIconNode.attrs.style) {
      delete tagIconNode.attrs.style.backgroundColor;
      delete tagIconNode.attrs.style['--color'];
    }

    const color = tag.color();

    return (
      <li
        className={classList('Asirem-TagTile', { colored: Boolean(color) }, color ? textContrastClass(color) : null)}
        style={color ? { '--tag-bg': color } : undefined}
      >
        <div className="Asirem-TagTile-info">
          <div className="Asirem-TagTile-icon">{tagIconNode}</div>
          <div className="Asirem-TagTile-content">
            <Link className="Asirem-TagTile-mainLink" href={app.route.tag(tag)}>
              <h3 className="Asirem-TagTile-name">{tag.name()}</h3>
              <p className="Asirem-TagTile-description">{tag.description()}</p>
            </Link>
            {children && children.length ? (
              <div className="Asirem-TagTile-children">
                {children.map((child) => [
                  <Link href={app.route.tag(child)} className="TagLabel">
                    {child.name()}
                  </Link>,
                  ' ',
                ])}
              </div>
            ) : null}
            {lastPostedDiscussion ? (
              <Link
                className="Asirem-TagTile-lastPostedDiscussion"
                href={app.route.discussion(lastPostedDiscussion, lastPostedDiscussion.lastPostNumber())}
              >
                <span className="Asirem-TagTile-lastPostedDiscussion-title">{lastPostedDiscussion.title()}</span>
                {humanTime(lastPostedDiscussion.lastPostedAt())}
              </Link>
            ) : (
              <span className="Asirem-TagTile-lastPostedDiscussion" />
            )}
          </div>
        </div>
      </li>
    );
  });

  override(TagsPage.prototype, 'cloudView', function (original, cloud) {
    const tagLabel = flarum.reg.checkModule('flarum-tags', 'common/helpers/tagLabel');

    if (!tagLabel) {
      return original(cloud);
    }

    return <div className="Asirem-TagCloud">{cloud.map((tag) => [tagLabel(tag, { link: true }), ' '])}</div>;
  });
}
