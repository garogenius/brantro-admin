"use client";
import { ADMIN_MENU_ITEMS } from "@/assets/data/menu/admin-menu-items";
import { ARTIST_MENU_ITEMS } from "@/assets/data/menu/artist-menu-items";
import { CREATOR_MENU_ITEMS } from "@/assets/data/menu/creator-menu-items";
import { DEFAULT_MENU_ITEMS } from "@/assets/data/menu/default-menu-items";
import { HOST_MENU_ITEMS } from "@/assets/data/menu/host-menu-items";
import { INFLUENCER_MENU_ITEMS } from "@/assets/data/menu/influencer-menu-items";
import { MANAGER_MENU_ITEMS } from "@/assets/data/menu/manager-menu-items";
import { MEDIA_MENU_ITEMS } from "@/assets/data/menu/midia-menu-items";
import { PRODUCER_MENU_ITEMS } from "@/assets/data/menu/producer-menu-items";
import { RADIO_MENU_ITEMS } from "@/assets/data/menu/radio-menu-items";
import { TV_MENU_ITEMS } from "@/assets/data/menu/tv-menu-items";
import { UGC_MENU_ITEMS } from "@/assets/data/menu/ugc-menu-items";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import {
  findAllParent,
  findMenuItem,
  getMenuItemFromURL,
} from "@/helpers/Manu";
import { useAuthStore } from "@/store/auth.store";
import { MenuItemType, SubMenus } from "@/types/menu";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, MouseEvent, useCallback, useEffect, useState } from "react";
import { Collapse } from "react-bootstrap";

const MenuItemWithChildren = ({
  item,
  className,
  linkClassName,
  subMenuClassName,
  activeMenuItems,
  toggleMenu,
}: SubMenus) => {
  const [open, setOpen] = useState<boolean>(
    activeMenuItems!.includes(item.key),
  );

  useEffect(() => {
    setOpen(activeMenuItems!.includes(item.key));
  }, [activeMenuItems, item]);

  const toggleMenuItem = (e: MouseEvent<HTMLParagraphElement>) => {
    e.preventDefault();
    const status = !open;
    setOpen(status);
    if (toggleMenu) toggleMenu(item, status);
    return false;
  };

  const getActiveClass = useCallback(
    (item: MenuItemType) => {
      return activeMenuItems?.includes(item.key) ? "active" : "";
    },
    [activeMenuItems],
  );

  return (
    <li className={className}>
      <div
        onClick={toggleMenuItem}
        aria-expanded={open}
        role="button"
        className={clsx(linkClassName)}
      >
        {item.icon && (
          <span className="nav-icon">
            {" "}
            <IconifyIcon icon={item.icon} />{" "}
          </span>
        )}
        <span className="nav-text">{item.label}</span>
        {!item.badge ? (
          <IconifyIcon icon="bx:chevron-down" className="menu-arrow ms-auto" />
        ) : (
          <span
            className={`badge badge-pill text-end bg-${item.badge.variant}`}
          >
            {item.badge.text}
          </span>
        )}
      </div>
      <Collapse in={open}>
        <div>
          <ul className={clsx(subMenuClassName)}>
            {(item.children || []).map((child, idx) => {
              return (
                <Fragment key={child.key + idx}>
                  {child.children ? (
                    <MenuItemWithChildren
                      item={child}
                      linkClassName={clsx("nav-link", getActiveClass(child))}
                      activeMenuItems={activeMenuItems}
                      className="sub-nav-item"
                      subMenuClassName="nav sub-navbar-nav"
                      toggleMenu={toggleMenu}
                    />
                  ) : (
                    <MenuItem
                      item={child}
                      className="sub-nav-item"
                      linkClassName={clsx(
                        "sub-nav-link",
                        getActiveClass(child),
                      )}
                    />
                  )}
                </Fragment>
              );
            })}
          </ul>
        </div>
      </Collapse>
    </li>
  );
};

const MenuItem = ({ item, className, linkClassName }: SubMenus) => {
  return (
    <li className={className}>
      <MenuItemLink item={item} className={linkClassName} />
    </li>
  );
};

const MenuItemLink = ({ item, className }: SubMenus) => {
  return (
    <Link
      href={item.url ?? ""}
      target={item.target}
      className={clsx(className, { disabled: item.isDisabled })}
    >
      {item.icon && (
        <span className="nav-icon">
          <IconifyIcon icon={item.icon} />
        </span>
      )}
      <span className="nav-text">{item.label}</span>
      {item.badge && (
        <span className={`badge badge-pill text-end bg-${item.badge.variant}`}>
          {item.badge.text}
        </span>
      )}
    </Link>
  );
};

type AppMenuProps = {
  menuItems: Array<MenuItemType>;
};

export const roleMenuMap: Record<string, MenuItemType[]> = {
  ADMIN: ADMIN_MENU_ITEMS,
  SUPER_ADMIN: ADMIN_MENU_ITEMS,

  HOST: HOST_MENU_ITEMS,

  RADIO_STATION: RADIO_MENU_ITEMS,
  TV_STATION: TV_MENU_ITEMS,
  MEDIA_HOUSE: MEDIA_MENU_ITEMS,

  INFLUENCER: INFLUENCER_MENU_ITEMS,
  ARTIST: ARTIST_MENU_ITEMS,
  UGC_CREATOR: UGC_MENU_ITEMS,
  CREATOR: CREATOR_MENU_ITEMS,

  TALENT_MANAGER: MANAGER_MENU_ITEMS,
  PRODUCER: PRODUCER_MENU_ITEMS,
};

const AppMenu = () => {
  const pathname = usePathname();
  const authenticatedUser = useAuthStore((state) => state.user);

  const getMenuItems = () => {
    let rolesArray: string[] = [];
    
    if (authenticatedUser?.roles) {
      if (Array.isArray(authenticatedUser.roles)) {
        rolesArray = authenticatedUser.roles;
      } else if (typeof authenticatedUser.roles === 'string') {
        rolesArray = authenticatedUser.roles.split(',').map((r: string) => r.trim());
      }
    } else if (authenticatedUser?.role) {
      rolesArray = [authenticatedUser.role];
    }

    if (rolesArray.length === 0) return DEFAULT_MENU_ITEMS;

    // Remove duplicates based on item key
    const allItems: MenuItemType[] = [];
    const seenKeys = new Set<string>();

    rolesArray.forEach(role => {
      const items = roleMenuMap[role] || [];
      items.forEach(item => {
        if (!seenKeys.has(item.key)) {
          seenKeys.add(item.key);
          allItems.push(item);
        }
      });
    });

    return allItems.length > 0 ? allItems : DEFAULT_MENU_ITEMS;
  };

  const menuItems = getMenuItems();

  const [activeMenuItems, setActiveMenuItems] = useState<Array<string>>([]);
  const toggleMenu = (menuItem: MenuItemType, show: boolean) => {
    if (show)
      setActiveMenuItems([menuItem.key, ...findAllParent(menuItems, menuItem)]);
  };

  const getActiveClass = useCallback(
    (item: MenuItemType) => {
      return activeMenuItems?.includes(item.key) ? "active" : "";
    },
    [activeMenuItems],
  );

  const activeMenu = useCallback(() => {
    const trimmedURL = pathname?.replaceAll("", "");
    const matchingMenuItem = getMenuItemFromURL(menuItems, trimmedURL);

    if (matchingMenuItem) {
      const activeMt = findMenuItem(menuItems, matchingMenuItem.key);
      if (activeMt) {
        setActiveMenuItems([
          activeMt.key,
          ...findAllParent(menuItems, activeMt),
        ]);
      }

      setTimeout(() => {
        const activatedItem: HTMLAnchorElement | null = document.querySelector(
          `#leftside-menu-container .simplebar-content a[href="${trimmedURL}"]`,
        );
        if (activatedItem) {
          const simplebarContent = document.querySelector(
            "#leftside-menu-container .simplebar-content-wrapper",
          );
          if (simplebarContent) {
            const offset = activatedItem.offsetTop - window.innerHeight * 0.4;
            scrollTo(simplebarContent, offset, 600);
          }
        }
      }, 400);

      // scrollTo (Left Side Bar Active Menu)
      const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t + b;
        t--;
        return (-c / 2) * (t * (t - 2) - 1) + b;
      };

      const scrollTo = (element: any, to: number, duration: number) => {
        const start = element.scrollTop,
          change = to - start,
          increment = 20;
        let currentTime = 0;
        const animateScroll = function () {
          currentTime += increment;
          const val = easeInOutQuad(currentTime, start, change, duration);
          element.scrollTop = val;
          if (currentTime < duration) {
            setTimeout(animateScroll, increment);
          }
        };
        animateScroll();
      };
    }
  }, [pathname, menuItems]);

  useEffect(() => {
    if (menuItems && menuItems.length > 0) activeMenu();
  }, [activeMenu, menuItems]);

  return (
    <ul className="navbar-nav" id="navbar-nav">
      {(menuItems || []).map((item, idx) => {
        return (
          <Fragment key={item.key + idx}>
            {item.isTitle ? (
              <li className={clsx("menu-title", { "mt-2": idx != 0 })}>
                {item.label}
              </li>
            ) : (
              <>
                {item.children ? (
                  <MenuItemWithChildren
                    item={item}
                    toggleMenu={toggleMenu}
                    className="nav-item"
                    linkClassName={clsx(
                      "nav-link menu-arrow",
                      getActiveClass(item),
                    )}
                    subMenuClassName="nav sub-navbar-nav"
                    activeMenuItems={activeMenuItems}
                  />
                ) : (
                  <MenuItem
                    item={item}
                    linkClassName={clsx("nav-link", getActiveClass(item))}
                    className="nav-item"
                  />
                )}
              </>
            )}
          </Fragment>
        );
      })}
    </ul>
  );
};

export default AppMenu;
