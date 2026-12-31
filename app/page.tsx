"use client";

import { useState } from "react";
import {
  Bell, Bookmark, BriefcaseBusiness, ChevronDown, Clapperboard, Compass,
  Gamepad2, Home, ImagePlus, MapPin, MessageCircle, MoreHorizontal,
  Plus, Search, Send, Smile, Users, Video, ThumbsUp, Share2, Menu,
  Settings, ShieldCheck, Sparkles, Globe2, Heart, X
} from "lucide-react";

const stories = [
  { name: "Your story", initials: "＋", tone: "story-own" },
  { name: "Amina Yusuf", initials: "AY", tone: "story-a" },
  { name: "Musa Bello", initials: "MB", tone: "story-b" },
  { name: "Hauwa Ali", initials: "HA", tone: "story-c" },
  { name: "Ibrahim S.", initials: "IS", tone: "story-d" }
];

const posts = [
  { id: 1, name: "Amina Yusuf", initials: "AY", time: "24 min ago · 🌍", text: "A new day, a new opportunity to learn, create and make a difference. What is one thing you are working towards this week?", tag: "Community", likes: 128, comments: 24, tone: "avatar-a", image: "sunrise" },
  { id: 2, name: "SYBANO Creators", initials: "SC", time: "1 hr ago · Public", text: "Welcome to a new space for ideas, people and communities. Share your story. Find your people. Build something meaningful. ✨", tag: "SYBANO update", likes: 346, comments: 51, tone: "avatar-brand", image: "" }
];

const menu = [
  { label: "Home", icon: Home, active: true },
  { label: "Friends", icon: Users },
  { label: "Watch", icon: Clapperboard },
  { label: "Memories", icon: Heart },
  { label: "Saved", icon: Bookmark },
  { label: "Groups", icon: Users },
  { label: "Pages", icon: BriefcaseBusiness },
  { label: "Marketplace", icon: Compass },
  { label: "Gaming", icon: Gamepad2 }
];

export default function HomePage() {
  const [liked, setLiked] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("For you");
  const [composer, setComposer] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");

  const toggleLike = (id: number) => setLiked(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup"><div className="brand-mark">S</div><span>sybano<span className="brand-dot">.</span></span></div>
        <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={21}/></button>
        <label className="searchbox"><Search size={18}/><input placeholder="Search SYBANO" aria-label="Search SYBANO"/><kbd>⌘ K</kbd></label>
        <nav className="topnav" aria-label="Main navigation">
          <button className="topnav-item selected" aria-label="Home"><Home size={21}/></button>
          <button className="topnav-item" aria-label="Watch"><Clapperboard size={21}/></button>
          <button className="topnav-item" aria-label="Groups"><Users size={21}/></button>
          <button className="topnav-item" aria-label="Marketplace"><Compass size={21}/></button>
        </nav>
        <div className="top-actions">
          <button className="icon-button" aria-label="Messages" onClick={() => setNotice("Messenger is coming in the next build.")}><MessageCircle size={19}/></button>
          <button className="icon-button notification" aria-label="Notifications" onClick={() => setNotice("You are all caught up.")}><Bell size={19}/><i/></button>
          <button className="profile-chip"><span className="mini-avatar">SB</span><ChevronDown size={15}/></button>
        </div>
      </header>

      <div className="page-grid">
        <aside className={`left-rail ${mobileMenu ? "open" : ""}`}>
          <div className="profile-summary"><div className="large-avatar">SB</div><div><strong>Your profile</strong><span>View your profile</span></div></div>
          <div className="rail-label">YOUR SPACE</div>
          {menu.map(({label, icon: Icon, active}) => <button key={label} className={`rail-link ${active ? "active" : ""}`} onClick={() => {setNotice(label + " section is being prepared."); setMobileMenu(false);}}><Icon size={19}/><span>{label}</span>{label === "Friends" && <b>3</b>}</button>)}
          <div className="rail-divider"/>
          <div className="rail-label">SHORTCUTS</div>
          <button className="rail-link" onClick={() => setNotice("Your communities are coming soon.")}><div className="shortcut-icon violet">C</div><span>Creators Circle</span></button>
          <button className="rail-link" onClick={() => setNotice("Your communities are coming soon.")}><div className="shortcut-icon orange">T</div><span>Tech & Innovation</span></button>
          <button className="rail-link" onClick={() => setNotice("Your communities are coming soon.")}><div className="shortcut-icon green">N</div><span>Naija Connect</span></button>
          <div className="rail-footer"><span>Privacy</span><span>Terms</span><span>About</span><span>© 2027 SYBANO</span></div>
        </aside>

        <section className="feed-column">
          <div className="welcome-row"><div><p className="eyebrow">WEDNESDAY, DECEMBER 31</p><h1>Your world, <em>connected.</em></h1><p className="welcome-sub">Catch up with the people and communities you care about.</p></div><div className="welcome-spark"><Sparkles size={23}/></div></div>

          <section className="stories-panel">
            <div className="section-heading"><div><h2>Stories</h2><p>Moments that disappear in 24 hours</p></div><button className="text-button" onClick={() => setNotice("All stories will appear here.")}>See all <span>→</span></button></div>
            <div className="stories-row">{stories.map((story, i) => <button key={story.name} className="story-card" onClick={() => setNotice(i === 0 ? "Story creation will be available soon." : story.name + "'s story is not available in this preview.")}><div className={`story-art ${story.tone}`}>{story.initials}</div><span>{story.name}</span></button>)}</div>
          </section>

          <section className="composer-card">
            <div className="composer-top"><div className="large-avatar small">SB</div><button className="composer-input" onClick={() => document.getElementById("post-input")?.focus()}>What’s on your mind?</button></div>
            <textarea id="post-input" value={composer} onChange={e => setComposer(e.target.value)} placeholder="Share an update with your community..." rows={2}/>
            <div className="composer-bottom"><div className="composer-tools"><button onClick={() => setNotice("Photo and video uploads are being connected.")}><ImagePlus size={18}/> Photo/video</button><button onClick={() => setNotice("Live video is coming soon.")}><Video size={18}/> Live</button><button onClick={() => setNotice("Feeling and activity tags are coming soon.")}><Smile size={18}/> Feeling</button></div><button className="primary-button" disabled={!composer.trim()} onClick={() => {setNotice("Post composer preview: publishing will be enabled after account and database setup."); setComposer("");}}>Post <Send size={15}/></button></div>
          </section>

          <div className="feed-tabs"><div className="section-heading"><div><h2>Your feed</h2><p>Ideas, updates and conversations</p></div><button className="filter-button"><Globe2 size={15}/> Public <ChevronDown size={14}/></button></div><div className="tab-row">{["For you", "Following", "Recent"].map(tab => <button key={tab} onClick={() => setActiveTab(tab)} className={activeTab === tab ? "active" : ""}>{tab}</button>)}</div></div>

          {posts.map(post => <article className="post-card" key={post.id}><div className="post-head"><div className={`post-avatar ${post.tone}`}>{post.initials}</div><div className="post-author"><strong>{post.name} {post.id === 2 && <ShieldCheck size={14}/>}</strong><span>{post.time}</span></div><button className="icon-button subtle" aria-label="More options" onClick={() => setNotice("Post options will be available when signed in.")}><MoreHorizontal size={20}/></button></div><p className="post-copy">{post.text}</p>{post.image && <div className="post-image"><div className="sun-orb"/><div className="sun-horizon"/><span>MAKE TODAY COUNT</span></div>}<div className="post-tag">{post.tag}</div><div className="post-stats"><span>{post.likes + (liked.includes(post.id) ? 1 : 0)} reactions</span><span>{post.comments} comments · 8 shares</span></div><div className="post-actions"><button className={liked.includes(post.id) ? "liked" : ""} onClick={() => toggleLike(post.id)}><ThumbsUp size={17}/>{liked.includes(post.id) ? "Liked" : "Like"}</button><button onClick={() => setNotice("Comments will be available when accounts are connected.")}><MessageCircle size={17}/>Comment</button><button onClick={() => setNotice("Share options are coming soon.")}><Share2 size={17}/>Share</button></div></article>)}
          <div className="end-feed"><div className="end-icon"><Sparkles size={18}/></div><strong>You’re all caught up</strong><span>More stories will appear as your community grows.</span></div>
        </section>

        <aside className="right-rail">
          <section className="side-card"><div className="section-heading compact"><div><h2>People you may know</h2><p>Grow your circle</p></div><button className="more-link" onClick={() => setNotice("Friend suggestions are coming soon.")}>See all</button></div>{[{name:"Maryam Sani",sub:"8 mutual friends",initials:"MS",tone:"avatar-c"},{name:"Abdullahi Musa",sub:"5 mutual friends",initials:"AM",tone:"avatar-b"},{name:"Fatima Ibrahim",sub:"3 mutual friends",initials:"FI",tone:"avatar-d"}].map(person => <div className="suggestion" key={person.name}><div className={`post-avatar ${person.tone}`}>{person.initials}</div><div className="suggestion-info"><strong>{person.name}</strong><span>{person.sub}</span></div><button className="add-friend" onClick={() => setNotice("Friend requests will be enabled after sign-in.")}><Plus size={17}/></button></div>)}</section>
          <section className="side-card trend-card"><div className="section-heading compact"><div><h2>Trending in SYBANO</h2><p>Conversations happening now</p></div><Sparkles size={17}/></div>{[{tag:"#TechNaija",count:"2.4k posts",topic:"Technology"},{tag:"#CreativeMinds",count:"1.8k posts",topic:"Community"},{tag:"#BuildInPublic",count:"940 posts",topic:"Innovation"}].map(item => <button className="trend" key={item.tag} onClick={() => setNotice("Trending topics will be powered by live posts.")}><span>{item.topic}</span><strong>{item.tag}</strong><small>{item.count}</small></button>)}</section>
          <section className="side-card community-card"><div className="community-glow"><Users size={23}/></div><div><strong>Find your people.</strong><p>Join communities built around what you love.</p><button onClick={() => setNotice("Communities are coming soon.")}>Explore communities →</button></div></section>
          <div className="right-footer"><span>Help Centre</span><span>Community Guidelines</span><span>Cookies</span><span>© 2027 SYBANO</span></div>
        </aside>
      </div>
      {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}
    </main>
  );
}