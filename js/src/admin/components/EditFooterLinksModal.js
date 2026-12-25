import app from 'flarum/admin/app';
import Modal from 'flarum/common/components/Modal';
import Button from 'flarum/common/components/Button';
import Stream from 'flarum/common/utils/Stream';
import extractText from 'flarum/common/utils/extractText';
import saveSettings from 'flarum/admin/utils/saveSettings';

export default class EditFooterLinksModal extends Modal {
  oninit(vnode) {
    super.oninit(vnode);

    const footerLinks = app.data.settings['ixiangpro-asirem.footer_links'];
    let parsed = [];

    if (footerLinks) {
      try {
        const raw = JSON.parse(footerLinks);
        if (Array.isArray(raw)) {
          parsed = raw;
        }
      } catch (e) {
        parsed = [];
      }
    }

    const links = parsed
      .filter((item) => item !== null)
      .map((item) => ({
        ...item,
        links: Array.isArray(item.links) ? item.links.filter((link) => link !== null) : [],
      }));

    this.links = Stream(links);
    this.loading = Stream(false);
  }

  title() {
    return app.translator.trans('ixiangpro-asirem.admin.settings.edit_footer_links');
  }

  className() {
    return 'EditFooterLinksModal Modal--medium';
  }

  content() {
    return (
      <div className="EditFooterLinksModal-groups Modal-body">
        {this.links().map((group, groupIndex) => (
          <div className="EditFooterLinksModal-groups-item">
            <div className="EditFooterLinksModal-groups-item-title">
              <div
                className="EditFooterLinksModal-groups-item-title-text"
                contenteditable="true"
                role="textbox"
                oninput={(e) => {
                  this.saveGroup({ ...group, title: e.target.textContent || '' }, groupIndex);
                }}
              >
                {group.title}
              </div>
              <div className="EditFooterLinksModal-groups-item-title-controls">
                <Button
                  className="Button Button--icon"
                  icon="fas fa-times"
                  aria-label={extractText(app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.remove_group'))}
                  onclick={() => {
                    this.saveGroup(group, groupIndex, true);
                  }}
                />
              </div>
            </div>
            <div className="EditFooterLinksModal-links">
              {group.links.map((link, index) => this.link(link, index, groupIndex))}
              <Button
                className="Button"
                icon="fas fa-plus"
                onclick={() => {
                  this.saveLink({ url: '', label: '' }, groupIndex);
                }}
              >
                {app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.add_link')}
              </Button>
            </div>
          </div>
        ))}
        <div className="EditFooterLinksModal-controls">
          <Button
            className="Button Button--primary"
            loading={this.loading()}
            onclick={() => {
              this.loading(true);

              saveSettings({
                'ixiangpro-asirem.footer_links': JSON.stringify(this.links()),
              })
                .then(() => {
                  this.loading(false);
                  app.modal.close();
                })
                .catch(() => {
                  this.loading(false);
                  m.redraw();
                });
            }}
          >
            {app.translator.trans('core.admin.settings.submit_button')}
          </Button>
          <Button
            className="Button"
            icon="fas fa-plus-circle"
            onclick={() => {
              this.saveGroup({
                title: extractText(
                  app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.group_name', { number: this.links().length + 1 })
                ),
                links: [],
              });
            }}
          >
            {app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.add_group')}
          </Button>
        </div>
      </div>
    );
  }

  link({ url, label }, index, groupIndex) {
    const labelText = extractText(app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.link_label'));
    const urlText = extractText(app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.link_url'));

    return (
      <div className="EditFooterLinksModal-links-item">
        <input
          oninput={(e) => {
            this.saveLink({ url, label: e.target.value }, groupIndex, index);
          }}
          value={label}
          className="FormControl EditFooterLinksModal-links-item-label"
          placeholder={labelText}
          aria-label={labelText}
        />
        <input
          oninput={(e) => {
            this.saveLink({ label, url: e.target.value }, groupIndex, index);
          }}
          value={url}
          className="FormControl EditFooterLinksModal-links-item-url"
          placeholder={urlText}
          aria-label={urlText}
        />
        <Button
          className="Button Button--icon"
          icon="fas fa-times"
          aria-label={extractText(app.translator.trans('ixiangpro-asirem.admin.settings.links_modal.remove_link'))}
          onclick={() => {
            this.saveLink({}, groupIndex, index, true);
          }}
        />
      </div>
    );
  }

  saveLink(link, groupIndex, index = null, del = false) {
    const links = [...this.links()];

    if (del) {
      links[groupIndex].links.splice(index, 1);
    } else if (index !== null) {
      links[groupIndex].links[index] = link;
    } else {
      links[groupIndex].links.push(link);
    }

    this.links(links);
  }

  saveGroup(group, groupIndex = null, del = false) {
    const links = [...this.links()];

    if (del) {
      links.splice(groupIndex, 1);
    } else if (groupIndex !== null) {
      links[groupIndex] = group;
    } else {
      links.push(group);
    }

    this.links(links);
  }
}
