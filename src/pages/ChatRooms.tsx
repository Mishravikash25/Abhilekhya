import React from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Hash, Search, Send, Users } from 'lucide-react';
import './ChatRooms.css';

export const ChatRooms: React.FC = () => {
  return (
    <div className="rooms-page">
      {/* Sidebar: Channels */}
      <div className="rooms-sidebar">
        <div className="rooms-sidebar-header">
          <h3>Community Rooms</h3>
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Find subjects..." className="room-search" />
          </div>
        </div>
        <div className="channel-list">
          <div className="channel-group">
            <h4>Engineering</h4>
            <div className="channel active"><Hash size={16}/> CS 101 - Algorithms</div>
            <div className="channel"><Hash size={16}/> Thermodynamics Help</div>
            <div className="channel"><Hash size={16}/> EE Circuit Design</div>
          </div>
          <div className="channel-group">
            <h4>Medical</h4>
            <div className="channel"><Hash size={16}/> Anatomy Diagrams</div>
            <div className="channel"><Hash size={16}/> Biochemistry Notes</div>
          </div>
          <div className="channel-group">
            <h4>School Boards</h4>
            <div className="channel"><Hash size={16}/> Class 12 Physics CBSE</div>
            <div className="channel"><Hash size={16}/> ICSE Board Discussion</div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="room-main">
        <div className="room-header">
          <div className="room-title">
            <h2><Hash size={24}/> CS 101 - Algorithms</h2>
            <p>Discuss sorting, graph theory, and dynamic programming.</p>
          </div>
          <div className="room-stats">
            <Users size={18} /> <span>143 Online</span>
          </div>
        </div>
        
        <div className="room-feed">
          <div className="feed-message">
            <div className="f-avatar bg-blue">S</div>
            <div className="f-content">
              <span className="f-author">Student_104 <span className="f-time">Today at 2:15 PM</span></span>
              <p>Does anyone have good notes for Dijkstra's algorithm? The textbook is too confusing.</p>
            </div>
          </div>
          <div className="feed-message">
             <div className="f-avatar bg-pink">R</div>
            <div className="f-content">
              <span className="f-author sys-badge">Raj (Top Seller) <span className="f-time">Today at 2:17 PM</span></span>
              <p>Yeah, check out my Graph Theory mind maps bundle in the marketplace. I specifically broke down Dijkstra step-by-step visually.</p>
            </div>
          </div>
        </div>

        <div className="room-input-area">
          <Input 
            placeholder="Message #CS101-Algorithms..." 
            // no label
          />
          <Button variant="primary" leftIcon={<Send size={18}/>}>Send</Button>
        </div>
      </div>
    </div>
  );
};
