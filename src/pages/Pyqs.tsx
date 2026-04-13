import React from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import { PageLayout, SidebarFilters, ContentGrid } from '../components/layout/PageLayout';
import { ContentCard } from '../components/ui/ContentCard';

const mockPyqs = [
  { id: '10', title: 'CBSE Class 12 Physics 10-Year Chapterwise', author: 'EduTech Inc.', price: 15.00, rating: 4.9, reviews: 340, format: 'PDF', cover: 'blue', desc: 'Complete solved papers with step-by-step verified solutions.' },
  { id: '11', title: 'JEE Advanced Mathematics PYQ Archive', author: 'Prof. HC Verma', price: 29.99, rating: 4.8, reviews: 215, format: 'PDF', cover: 'green', desc: 'The definitive guide for rigorous mathematical problem solving.' },
  { id: '12', title: 'UPSC Prelims Last 5 Years Solved', author: 'IAS Prep Hub', price: 12.50, rating: 4.7, reviews: 180, format: 'PDF', cover: 'pink', desc: 'Detailed explanations mapped to the UPSC syllabus core.' },
  { id: '13', title: 'NEET UG Biology Past Papers', author: 'BioMaster', price: 0.00, rating: 4.9, reviews: 520, format: 'PDF', cover: 'blue', desc: 'Free resource containing all past NCERT aligned questions.' },
  { id: '14', title: 'GATE Computer Science 2024 Pack', author: 'TechGateway', price: 19.50, rating: 4.6, reviews: 95, format: 'ZIP', cover: 'purple', desc: 'Extensive coverage of algorithmic and theoretical past questions.' },
];

export const Pyqs: React.FC = () => {
  const HeaderActions = (
    <>
      <div className="marketplace-header-content">
        <h1>Previous Year Questions</h1>
        <p>Master your exams by practicing with real, verified past papers.</p>
      </div>
      <select className="ui-input" style={{ width: '180px', background: 'var(--bg-secondary)' }}>
        <option>Relevance</option>
        <option>Highest Rated</option>
        <option>Newest Uploads</option>
      </select>
    </>
  );

  return (
    <PageLayout>
      <SidebarFilters>
        <h3 className="sidebar-heading">Question Bank Library</h3>
        
        <div style={{ position: 'relative', width: '100%' }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text"
            style={{ width: '100%', padding: '12px 16px 12px 42px', borderRadius: '999px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
            placeholder="Search past papers..." 
          />
        </div>

        <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', width: '100%' }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
            <Filter size={14} style={{ display: 'inline', marginRight: 4 }} /> By Examination
          </h4>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> CBSE Boards
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> JEE Main/Adv
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> NEET UG
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> UPSC CSE
          </label>
        </div>
      </SidebarFilters>

      <ContentGrid header={HeaderActions}>
        {mockPyqs.map((item) => (
          <ContentCard
            key={item.id}
            id={item.id}
            type="pyq"
            title={item.title}
            author={item.author}
            description={item.desc}
            price={item.price}
            rating={item.rating}
            reviews={item.reviews}
            icon={<BookOpen size={24} />}
            backgroundColorClass={`bg-${item.cover}`}
            ctaText="View Pack"
          />
        ))}
      </ContentGrid>
    </PageLayout>
  );
};
