# luci-app-uxprouter

LuCI app for the **uxp OpenWrt router** profile: default redir peer, transparent
TCP/UDP redir instances (`ss_redir_tcp1.0` / `ss_redir_udp1.1`), and uxp-web
listen port.

UCI package: **`uxprouter`** (see `root/etc/config/uxprouter`).

Install via `make -C scripts/openwrt/ban2 luci`.
