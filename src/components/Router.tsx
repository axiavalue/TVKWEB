import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PageRoute } from '../types';

interface RouterContextType {
  currentPath: PageRoute;
  navigate: (path: PageRoute) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);
export const RouterProvider = ({ children }: { children: ReactNode }) => {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() => {
    let path = window.location.pathname;
    if (path.startsWith('/TVKWEB')) {
      path = path.slice('/TVKWEB'.length);
    }
    if (path === '') {
      path = '/';
    }
    const validPaths: PageRoute[] = ['/', '/biography', '/services', '/petition', '/contact', '/admin', '/Admin', '/Admine'];
    return validPaths.includes(path as PageRoute) ? (path as PageRoute) : '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      let path = window.location.pathname;
      if (path.startsWith('/TVKWEB')) {
        path = path.slice('/TVKWEB'.length);
      }
      if (path === '') {
        path = '/';
      }
      const validPaths: PageRoute[] = ['/', '/biography', '/services', '/petition', '/contact', '/admin', '/Admin', '/Admine'];
      if (validPaths.includes(path as PageRoute)) {
        setCurrentPath(path as PageRoute);
      } else {
        setCurrentPath('/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const BASE = '/TVKWEB';

  const navigate = (path: PageRoute) => {
    // Always push the full base-prefixed URL so GitHub Pages sees the correct path
    window.history.pushState(null, '', `${BASE}${path === '/' ? '' : path}`);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};

export const Link = ({
  to,
  children,
  className,
  activeClassName,
  id,
  onClick,
  ...rest
}: {
  to: PageRoute;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  [key: string]: any;
}) => {
  const { currentPath, navigate } = useRouter();
  const isActive = currentPath === to;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
    if (!e.defaultPrevented) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <a
      id={id}
      href={`/TVKWEB${to === '/' ? '' : to}`}
      onClick={handleClick}
      className={`${className || ''} ${isActive && activeClassName ? activeClassName : ''}`}
      {...rest}
    >
      {children}
    </a>
  );
};

export const Route = ({ path, element }: { path: PageRoute; element: ReactNode }) => {
  const { currentPath } = useRouter();
  return currentPath === path ? <>{element}</> : null;
};
export { RouterContext };
