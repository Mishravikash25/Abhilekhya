import React from 'react';
import { Search, Filter } from 'lucide-react';
import { PageLayout, SidebarFilters, ContentGrid } from '../components/layout/PageLayout';
import { ContentCard } from '../components/ui/ContentCard';

const mockMaps = [
  { id: '20', title: 'Complete Human Anatomy Mind Maps', author: 'MedVisuals', price: 25.00, rating: 5.0, reviews: 410, format: 'Image HQ', cover: 'pink', desc: 'Over 50+ beautifully illustrated full-system maps.', tags: ['Medical', 'Anatomy'] },
  { id: '21', title: 'Organic Chemistry Reactions Web', author: 'ChemMaster', price: 18.50, rating: 4.8, reviews: 290, format: 'PDF Map', cover: 'blue', desc: 'Connect every reaction algorithmically in one giant poster.', tags: ['Chemistry', 'JEE'] },
  { id: '22', title: 'World History Timeline Diagram', author: 'History Buffs', price: 10.00, rating: 4.6, reviews: 155, format: 'Image HQ', cover: 'green', desc: 'A vast visual timeline connecting wars, plagues, and dynasties.', tags: ['Humanities', 'UPSC'] },
];

export const MindMaps: React.FC = () => {
  const HeaderActions = (
    <>
      <div className="marketplace-header-content">
        <h1>Mind Maps</h1>
        <p>Digest complex concepts visually with high-res diagrammatic maps.</p>
      </div>
      <select className="ui-input" style={{ width: '180px', background: 'var(--bg-secondary)' }}>
        <option>Highest Rated</option>
        <option>Popularity</option>
        <option>Price (Low to High)</option>
      </select>
    </>
  );

  return (
    <PageLayout>
      <SidebarFilters>
        <h3 className="sidebar-heading">Visual Learnings</h3>
        
        <div style={{ position: 'relative', width: '100%' }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text"
            style={{ width: '100%', padding: '12px 16px 12px 42px', borderRadius: '999px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
            placeholder="Search mind maps..." 
          />
        </div>

        <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', width: '100%' }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            <Filter size={14} style={{ display: 'inline', marginRight: 4 }} /> Subject Area
          </h4>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Medical Sciences
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Physics & Chemistry
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Humanities
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Computer Science
          </label>
        </div>
      </SidebarFilters>

      <ContentGrid header={HeaderActions}>
        {mockMaps.map(item => (
          <ContentCard
            key={item.id}
            id={item.id}
            type="mindmap"
            title={item.title}
            author={item.author}
            description={item.desc}
            price={item.price}
            rating={item.rating}
            reviews={item.reviews}
            thumbnailUrl={`https://picsum.photos/seed/${item.id}/600/400`}  // dynamically placeholder for mind map
            tags={item.tags}
            ctaText="View Mind Map"
          />
        ))}
      </ContentGrid>
    </PageLayout>
  );
};
