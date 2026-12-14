'use strict';
'require view';
'require form';
'require uci';

return view.extend({
	render: function () {
		var m, s, o;

		m = new form.Map('uxprouter', _('UXP Router'),
			_('OpenWrt router profile: default redir peer, transparent ss-redir, and uxp-web. ' +
			  'Instance UCI IDs use underscores (ss_redir_tcp1_0); display names use dots (ss_redir_tcp1.0).'));

		s = m.section(form.NamedSection, 'main', 'uxprouter', _('Router'));
		s.addremove = false;

		o = s.option(form.Flag, 'enabled', _('Enable'));
		o.rmempty = false;

		o = s.option(form.Value, 'suffix', _('Instance suffix'),
			_('Used in UCI names: uxpserv{suffix}_N, uxplocal{suffix}_N, uxppeer{suffix}_N'));
		o.datatype = 'uinteger';
		o.placeholder = '1';

		o = s.option(form.Value, 'remote', _('Upstream host'),
			_('Short name or IP for client peers (e.g. kr1)'));
		o.datatype = 'host';
		o.placeholder = 'kr1';

		o = s.option(form.Value, 'redir_peer', _('Default redir peer'),
			_('shadowsocks-libev server section for LAN redir (plain AEAD recommended)'));
		o.placeholder = 'uxppeer1_2';

		o = s.option(form.Value, 'uxpweb_bind', _('uxp-web bind'));
		o.placeholder = '0.0.0.0';

		o = s.option(form.Value, 'uxpweb_port', _('uxp-web port'));
		o.datatype = 'port';
		o.placeholder = '4499';

		return m.render();
	}
});
