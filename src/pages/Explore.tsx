import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { Search, Filter, FileText } from 'lucide-react';
import { PageLayout, SidebarFilters, ContentGrid } from '../components/layout/PageLayout';
import { ContentCard } from '../components/ui/ContentCard';
import Skeleton from '../components/Skeleton';

export const Explore: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState('Relevance');
  
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchProducts = useCallback(async (pageNum: number) => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/products?page=${pageNum}&limit=9`);
      if (!res.ok) throw new Error('Failed to fetch products');
      const json = await res.json();
      
      setItems(prev => pageNum === 1 ? json.data : [...prev, ...json.data]);
      setHasMore(pageNum < json.meta.totalPages);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load marketplace data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts(1);
  }, [fetchProducts]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProducts(nextPage);
  };

  const filteredItems = useMemo(() => {
    return items
      .filter(item => item.title?.toLowerCase().includes(searchQuery.toLowerCase()) || item.author?.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        if (sortType === 'Price (Low to High)') return a.price - b.price;
        if (sortType === 'Highest Rated') return (b.rating || 0) - (a.rating || 0);
        return 0; // Relevance
      });
  }, [items, searchQuery, sortType]);

  const HeaderActions = (
    <>
      <div className="marketplace-header-content">
        <h1>Explore Premium Notes</h1>
        <p>Discover high-quality, verified academic resources.</p>
      </div>
      <select 
        className="ui-input" 
        style={{ width: '180px', background: 'var(--bg-secondary)' }}
        value={sortType} 
        onChange={(e) => setSortType(e.target.value)}
      >
        <option>Relevance</option>
        <option>Highest Rated</option>
        <option>Price (Low to High)</option>
      </select>
    </>
  );

  return (
    <>
      <Helmet>
        <title>Explore Marketplace | ABHILEKHYA</title>
        <meta name="description" content="Discover premium study materials, mind maps, and previous year questions." />
      </Helmet>
      
      <PageLayout>
        
        {/* Universal Sidebar */}
        <SidebarFilters>
          <div className="sidebar-heading" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Marketplace</span>
            <Button variant="ghost" size="sm" leftIcon={<Filter size={14} />}>Reset</Button>
          </div>
          
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text"
              style={{ width: '100%', padding: '12px 16px 12px 42px', borderRadius: '999px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
              placeholder="Search notes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', width: '100%' }}></div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
              Subject Domain
            </h4>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
              <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Physics
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
              <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Mathematics
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
              <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Computer Science
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', cursor: 'pointer' }}>
              <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} /> Chemistry
            </label>
          </div>
        </SidebarFilters>

        {/* Universal Grid */}
        <ContentGrid header={HeaderActions}>
          {filteredItems.map(item => (
            <ContentCard
               key={item.id}
               id={item.id}
               type="note"
               title={item.title}
               author={item.author}
               description={item.desc || "Comprehensive study materials perfectly formatted for fast revision."}
               price={item.price}
               rating={item.rating}
               reviews={item.reviews}
               icon={<FileText size={24} />}
               ctaText="View Note"
               backgroundColorClass={`bg-${item.cover || 'blue'}`}
            />
          ))}
          
          {loading && Array.from({ length: 3 }).map((_, i) => (
             <div key={`skeleton-${i}`} className="content-card" style={{ pointerEvents: 'none' }}>
               <Skeleton type="rect" style={{ height: '48px', width: '48px', borderRadius: '12px', marginBottom: '16px' }} />
               <Skeleton type="text" style={{ width: '80%', height: '24px', marginBottom: '8px' }} />
               <Skeleton type="text" style={{ width: '100%', height: '14px', marginBottom: '8px' }} />
               <Skeleton type="text" style={{ width: '60%', height: '14px', marginBottom: '24px' }} />
               <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                 <Skeleton type="text" style={{ width: '60px', height: '20px' }} />
                 <Skeleton type="text" style={{ width: '80px', height: '32px', borderRadius: '8px' }} />
               </div>
             </div>
          ))}
        </ContentGrid>
      </PageLayout>
      
      {!loading && hasMore && (
        <div style={{ textAlign: 'center', margin: '2rem 0 4rem' }}>
          <Button variant="secondary" size="lg" onClick={handleLoadMore}>
            Load More Materials
          </Button>
        </div>
      )}
    </>
  );
};
