import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const team = [
  {
    id: 1,
    name: 'Sadikshya Nepal',
    role: 'Founder',
    avatar: '👩‍💼',
    bio: "Sadikshya founded SAHAYOG with a profound vision to eradicate poverty and build sustainable, self-reliant communities across rural Nepal. She established the organization's core values from the ground up and continues to lead our overarching vision, strategic donor relations, and major initiatives today."
  },
  {
    id: 2,
    name: 'Tej Bahadur Khadka',
    role: 'CEO',
    avatar: '👨‍💼',
    bio: "As CEO, Tej oversees the intense, day-to-day operations and strategic expansion of SAHAYOG. Over the years, he spearheaded our disaster-relief response teams and currently manages the national distribution network, ensuring every donation reaches the hands that need it most."
  },
  {
    id: 3,
    name: 'Gunjan Shrestha',
    role: 'Managing Director',
    avatar: '👩‍💻',
    bio: "Gunjan is the operational mastermind behind SAHAYOG's financial structure and program management. She has successfully implemented innovative micro-financing models and currently directs our community empowerment programs, focusing heavily on youth education and women's independence."
  },
  {
    id: 4,
    name: 'Arina Yogi',
    role: 'President',
    avatar: '👩‍🏫',
    bio: "Arina serves as the President of our esteemed board of directors, ensuring SAHAYOG remains relentlessly true to its mission. She has successfully advocated for numerous social policy changes at the governmental level and currently leads our expansive international partnerships."
  }
];

const MemberModal = ({ member, onClose }) => {
  if (!member) return null;
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px', textAlign: 'center' }}>
        <div className="avatar" style={{ fontSize: '4rem', margin: '0 0 12px 0' }}>{member.avatar}</div>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', margin: '0 0 8px 0' }}>{member.name}</h2>
        <h4 style={{ color: 'var(--primary)', margin: '0 0 24px 0', fontSize: '1.1rem' }}>{member.role}</h4>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1.05rem', marginBottom: '32px' }}>
          {member.bio}
        </p>
        <button onClick={onClose} className="btn btn-primary" style={{ padding: '12px 32px' }}>
          Close Profile
        </button>
      </div>
    </div>
  );
};

const About = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper">

        <div className="mission-grid">
          <div className="mission-card glass-panel" style={{ marginBottom: 0 }}>
            <h2>Our Mission</h2>
            <p>
              To relentlessly combat poverty and inequality by empowering the youth, facilitating
              accessible education, and bridging the gap between generous global donors and
              under-resourced communities in Nepal. We believe in direct impact and complete transparency.
            </p>
          </div>
          <div className="mission-card glass-panel" style={{ marginBottom: 0, borderLeftColor: 'var(--secondary)' }}>
            <h2>Our Vision</h2>
            <p>
              A future where every individual, regardless of their geographical origin, has access
              to foundational resources, elite mentorship, and the ultimate opportunity to build
              a prosperous and financially independent life.
            </p>
          </div>
        </div>

        <div className="glass-panel text-center">
          <h1 className="dash-title">Executive Board</h1>
          <p className="subtitle" style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 32px auto' }}>
            Meet the visionary leaders driving SAHAYOG forward. <b>Click on a profile</b> to read their story!
          </p>

          <div className="team-grid">
            {team.map(member => (
              <div
                key={member.id}
                className="team-card"
                onClick={() => setSelectedMember(member)}
                style={{ cursor: 'pointer' }}
              >
                <div className="avatar" style={{ textShadow: '0 10px 20px rgba(0,0,0,0.5)' }}>{member.avatar}</div>
                <h3 style={{ fontSize: '1.3rem' }}>{member.name}</h3>
                <p className="role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
    </div>
  );
};

export default About;
