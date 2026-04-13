import React from 'react';
import './MarketplaceLayout.css';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="marketplace-page-layout animate-fade-in">
      {children}
    </div>
  );
};

export const SidebarFilters: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <aside className="marketplace-sidebar">
      {children}
    </aside>
  );
};

export const ContentGrid: React.FC<{ children: React.ReactNode; header?: React.ReactNode }> = ({ children, header }) => {
  return (
    <div className="marketplace-content-wrapper">
      {header && <div className="marketplace-grid-header">{header}</div>}
      <div className="marketplace-content-grid">
        {children}
      </div>
    </div>
  );
};
