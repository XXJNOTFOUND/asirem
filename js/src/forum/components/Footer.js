import app from 'flarum/forum/app';
import Component from 'flarum/common/Component';

export default class Footer extends Component {
  view() {
    if (!this.hasLinks() && !this.hasDescription() && !this.hasBottomLine()) {
      return null;
    }

    return (
      <div className="ThemeBaseFooter">
        {this.separator()}
        <div className="ThemeBaseFooter-container container">
          {this.upper()}
          {this.hasBottomLine() ? this.lower() : null}
        </div>
      </div>
    );
  }

  separator() {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="1440" height="288" className="Asirem-footerWaves" aria-hidden="true">
        <path
          fill-opacity="1"
          d="M0,224L18.5,186.7C36.9,149,74,75,111,58.7C147.7,43,185,85,222,112C258.5,139,295,149,332,154.7C369.2,160,406,160,443,149.3C480,139,517,117,554,101.3C590.8,85,628,75,665,96C701.5,117,738,171,775,165.3C812.3,160,849,96,886,101.3C923.1,107,960,181,997,218.7C1033.8,256,1071,256,1108,250.7C1144.6,245,1182,235,1218,202.7C1255.4,171,1292,117,1329,117.3C1366.2,117,1403,171,1422,197.3L1440,224L1440,320L1421.5,320C1403.1,320,1366,320,1329,320C1292.3,320,1255,320,1218,320C1181.5,320,1145,320,1108,320C1070.8,320,1034,320,997,320C960,320,923,320,886,320C849.2,320,812,320,775,320C738.5,320,702,320,665,320C627.7,320,591,320,554,320C516.9,320,480,320,443,320C406.2,320,369,320,332,320C295.4,320,258,320,222,320C184.6,320,148,320,111,320C73.8,320,37,320,18,320L0,320Z"
        ></path>
      </svg>
    );
  }

  upper() {
    const links = (app.forum.attribute('ixiangpro-asirem.footerLinks') || [])
      .filter((item) => item !== null)
      .map((item) => ({
        ...item,
        links: Array.isArray(item.links) ? item.links.filter((link) => link !== null) : [],
      }));

    const logoUrl = app.forum.attribute('logoUrl');
    const logoDarkModeUrl = app.forum.attribute('logoDarkModeUrl');
    const title = app.forum.attribute('title');

    return (
      <div className="ThemeBaseFooter-upper">
        <div className={['ThemeBaseFooter-about', this.hasLinks() ? '' : 'ThemeBaseFooter-about--large'].join(' ')}>
          <div className={['ThemeBaseFooter-logo', this.hasDescription() ? '' : 'ThemeBaseFooter-logo--large'].join(' ')}>
            {logoUrl ? (
              <>
                <img src={logoUrl} alt={title} className="Header-logo" />
                {logoDarkModeUrl ? <img src={logoDarkModeUrl} alt={title} className="Header-logo Header-logo--dark-mode" /> : null}
              </>
            ) : (
              <span className="ThemeBaseFooter-title">{title}</span>
            )}
          </div>
          {this.hasDescription() ? (
            <p className="ThemeBaseFooter-logo-description">{app.forum.attribute('ixiangpro-asirem.footerDescription')}</p>
          ) : null}
        </div>
        {this.hasLinks() ? (
          <div className="ThemeBaseFooter-links">
            {links.map((group) => (
              <div className="ThemeBaseFooter-linkGroup">
                <h6 className="ThemeBaseFooter-linkGroup-title">{group.title}</h6>
                <ul>
                  {group.links.map((link) => (
                    <li className="ThemeBaseFooter-links-item">
                      <a href={link.url} rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  lower() {
    return (
      <div className="ThemeBaseFooter-lower">
        <p className="ThemeBaseFooter-bottomLine">{app.forum.attribute('ixiangpro-asirem.footerBottomLine')}</p>
      </div>
    );
  }

  hasLinks() {
    const links = app.forum.attribute('ixiangpro-asirem.footerLinks');
    return Array.isArray(links) && links.length > 0;
  }

  hasDescription() {
    return Boolean(app.forum.attribute('ixiangpro-asirem.footerDescription'));
  }

  hasBottomLine() {
    return Boolean(app.forum.attribute('ixiangpro-asirem.footerBottomLine'));
  }
}
