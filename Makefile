# SPDX-License-Identifier: AGPL-3.0-or-later
# LuCI front for OpenWrt uxp router profile (redir, SOCKS, uxp-web).

include $(TOPDIR)/rules.mk

LUCI_TITLE:=UXP Router (OpenWrt)
LUCI_DEPENDS:=+luci-base
LUCI_PKGARCH:=all
PKG_LICENSE:=AGPL-3.0-or-later
PKG_NAME:=luci-app-uxprouter

include $(TOPDIR)/feeds/luci/luci.mk
