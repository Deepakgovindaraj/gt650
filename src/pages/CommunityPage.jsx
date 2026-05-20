import React, { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Plus,
  Share2,
  Bookmark,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { loadJSON, saveJSON } from '../utils/storage';
import Footer from '../components/Footer';

const STORAGE = 'gt650_community_posts';

const SEED_POSTS = [
  {
    id: 'p1',
    author: 'Rider_650',
    title: 'First 1000km on my GT',
    story: 'Absolutely in love with the parallel-twin mid-range punch. Highway cruising is incredibly stable. Only mods are genuine bar-end mirrors.',
    category: 'Ride Stories',
    bikeStyle: 'Apex Stealth Dark',
    likes: 24,
    likedByUser: false,
    comments: [
      { id: 'c1', author: 'Deep_650', text: 'Congrats rider! Did you stick to the break-in limit?' },
      { id: 'c2', author: 'Rider_650', text: 'Yes, kept it under 4000 RPM religiously for the first 500 km.' }
    ]
  },
  {
    id: 'p2',
    author: 'CafeKing',
    title: 'DIY Slip-on Exhaust Install',
    story: 'Fitted retro slip-on exhausts last night. Took about 2 hours in the garage. The exhaust note is deep, throaty, and sounds majestic without being obnoxious.',
    category: 'DIY Modifications',
    bikeStyle: 'Retro Chrome Edition',
    likes: 18,
    likedByUser: false,
    comments: [
      { id: 'c3', author: 'ExhaustMaster', text: 'Does it require an ECU remap or booster plug?' },
      { id: 'c4', author: 'CafeKing', text: 'Nope, standard closed-loop ECU adjusted perfectly in 10 mins idling.' }
    ]
  },
  {
    id: 'p3',
    author: 'IndianRider',
    title: 'Custom Paint & Neon Pin Highlights',
    story: 'Added custom racing decals and neon red wheel rims matching the studio design. It turns heads everywhere!',
    category: 'Build Showcases',
    bikeStyle: 'British Racing Green',
    likes: 31,
    likedByUser: false,
    comments: []
  }
];

const BIKE_STYLES = [
  { name: 'Apex Stealth Dark', color: 'from-zinc-900 via-zinc-800 to-zinc-950', border: 'border-zinc-700' },
  { name: 'Retro Chrome Edition', color: 'from-zinc-500 via-zinc-300 to-zinc-600', border: 'border-zinc-400' },
  { name: 'British Racing Green', color: 'from-emerald-950 via-zinc-900 to-zinc-950', border: 'border-emerald-700/60' },
  { name: 'Apex Crimson Red', color: 'from-red-950 via-zinc-900 to-zinc-950', border: 'border-red-900/60' }
];

const CATEGORIES = ['All', 'Build Showcases', 'Ride Stories', 'DIY Modifications'];

export default function CommunityPage() {
  const [posts, setPosts] = useState(() => loadJSON(STORAGE, SEED_POSTS));
  const [activeTab, setActiveTab] = useState('All');
  
  // Log Post states
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Apex Stealth Dark');
  const [selectedCategory, setSelectedCategory] = useState('Build Showcases');

  // Expanding comments section map
  const [expandedComments, setExpandedComments] = useState({});
  const [newCommentText, setNewCommentText] = useState({});

  const persist = (next) => {
    setPosts(next);
    saveJSON(STORAGE, next);
  };

  // Handle Post Like
  const handleLike = (id) => {
    const next = posts.map((p) => {
      if (p.id === id) {
        const liked = !p.likedByUser;
        return {
          ...p,
          likedByUser: liked,
          likes: liked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    });
    persist(next);
  };

  // Add Community Post
  const addPost = (e) => {
    e.preventDefault();
    if (!title.trim() || !story.trim()) {
      alert("Please enter a title and a story.");
      return;
    }

    const nextPost = {
      id: crypto.randomUUID(),
      author: 'Deep_Rider',
      title: title.trim(),
      story: story.trim(),
      category: selectedCategory,
      bikeStyle: selectedStyle,
      likes: 0,
      likedByUser: false,
      comments: []
    };

    persist([nextPost, ...posts]);
    setTitle('');
    setStory('');
  };

  // Toggle comments accordion
  const toggleComments = (id) => {
    setExpandedComments(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Add Comment on Post
  const handleAddComment = (postId, e) => {
    e.preventDefault();
    const commentText = newCommentText[postId] || '';
    if (!commentText.trim()) return;

    const next = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: crypto.randomUUID(),
              author: 'Deep_Rider',
              text: commentText.trim()
            }
          ]
        };
      }
      return p;
    });

    persist(next);
    setNewCommentText(prev => ({
      ...prev,
      [postId]: ''
    }));
  };

  const handleCommentTextChange = (postId, val) => {
    setNewCommentText(prev => ({
      ...prev,
      [postId]: val
    }));
  };

  // Filter posts
  const filteredPosts = posts.filter(p => activeTab === 'All' || p.category === activeTab);

  return (
    <div className="min-h-screen bg-black py-12 px-4 md:px-12 text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-3 block">
          GT 650 Riders Club
        </span>
        <h1 className="text-4xl font-black mb-10 uppercase tracking-wider">
          Rider Community <span className="text-red-600">Feed</span>
        </h1>

        {/* CREATE POST BOX */}
        <div className="glass-card p-6 rounded-3xl border border-zinc-800 bg-zinc-950/60 mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Plus className="text-red-500" size={18} />
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-300">
              Share your Spec, Build, or Ride story
            </h2>
          </div>

          <form onSubmit={addPost} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post Title (e.g. Western Ghats ride log)"
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-gray-300 focus:outline-none focus:border-red-700/60"
                >
                  <option value="Build Showcases">🏍️ Build Showcase</option>
                  <option value="Ride Stories">🛣️ Ride Story</option>
                  <option value="DIY Modifications">🔧 DIY Modification</option>
                </select>

                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-gray-300 focus:outline-none focus:border-red-700/60"
                >
                  {BIKE_STYLES.map(s => (
                    <option key={s.name} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <textarea
              required
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="What did you build? Where did you ride? Detailed specifications and story here..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600"
            />

            <button
              type="submit"
              className="px-6 py-2.5 bg-red-700 hover:bg-red-600 text-xs font-bold uppercase tracking-widest text-white rounded-xl transition-all shadow-[0_0_20px_rgba(190,15,15,0.25)]"
            >
              Publish Post
            </button>
          </form>
        </div>

        {/* FEED FILTER TABS */}
        <div className="flex border-b border-zinc-900 mb-8 overflow-x-auto gap-6 pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              className={`text-xs uppercase tracking-widest font-semibold pb-2 transition-all shrink-0 relative ${
                activeTab === cat ? 'text-red-500' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {cat}
              {activeTab === cat && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* FEED LIST */}
        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <p className="text-center text-sm text-zinc-600 italic py-12">
              No posts found in this category. Be the first to share one!
            </p>
          ) : (
            filteredPosts.map((post) => {
              const matchedStyle = BIKE_STYLES.find(s => s.name === post.bikeStyle) || BIKE_STYLES[0];
              
              return (
                <div
                  key={post.id}
                  className="glass-card rounded-3xl border border-zinc-800 bg-zinc-950/40 overflow-hidden shadow-lg hover:border-zinc-700 transition-all"
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-black text-red-500">
                          {post.author.slice(0,2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{post.author}</p>
                          <p className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider mt-0.5">
                            {post.category}
                          </p>
                        </div>
                      </div>

                      {/* Attached Configurator Spec Box */}
                      <div className={`px-3 py-1.5 rounded-xl bg-gradient-to-br ${matchedStyle.color} border ${matchedStyle.border} shrink-0 text-center max-w-[150px]`}>
                        <p className="text-[6px] uppercase tracking-widest text-zinc-400 font-bold">Attached Build Spec</p>
                        <p className="text-[8px] font-bold text-white uppercase mt-0.5 truncate">{post.bikeStyle}</p>
                      </div>
                    </div>

                    {/* Title & Body */}
                    <h2 className="text-xl font-bold text-white mb-2">{post.title}</h2>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">{post.story}</p>

                    {/* Footer Actions */}
                    <div className="flex justify-between items-center border-t border-zinc-900 pt-4 text-xs font-semibold text-zinc-500">
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => handleLike(post.id)}
                          className={`flex items-center gap-1.5 transition-all ${
                            post.likedByUser ? 'text-red-500 scale-105' : 'hover:text-red-500'
                          }`}
                        >
                          <Heart size={16} fill={post.likedByUser ? '#ef4444' : 'none'} className="transition-transform duration-200" />
                          <span>{post.likes}</span>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => toggleComments(post.id)}
                          className="flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                          <MessageCircle size={16} />
                          <span>{post.comments.length} Comments</span>
                        </button>
                      </div>

                      <div className="flex gap-2">
                        <button className="p-1 hover:text-white transition-colors" aria-label="Bookmark post">
                          <Bookmark size={16} />
                        </button>
                        <button className="p-1 hover:text-white transition-colors" aria-label="Share post">
                          <Share2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* DYNAMIC COMMENTS BOARD ACCORDION */}
                    {expandedComments[post.id] && (
                      <div className="mt-6 border-t border-zinc-900 pt-5 space-y-4 animate-fade-in">
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                          Discussion Board
                        </p>

                        {/* List of comments */}
                        {post.comments.length === 0 ? (
                          <p className="text-xs text-zinc-600 italic">No comments yet. Write a response below!</p>
                        ) : (
                          <div className="space-y-3">
                            {post.comments.map((comment) => (
                              <div key={comment.id} className="p-3 bg-zinc-900/50 border border-zinc-900 rounded-2xl text-xs flex gap-2">
                                <div className="w-5 h-5 rounded-full bg-zinc-950 flex items-center justify-center text-[8px] text-zinc-500 font-bold shrink-0">
                                  {comment.author.slice(0,2).toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-bold text-zinc-300 uppercase text-[9px] tracking-wide">{comment.author}</p>
                                  <p className="text-zinc-400 mt-1 leading-normal">{comment.text}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Comment Input Form */}
                        <form onSubmit={(e) => handleAddComment(post.id, e)} className="flex gap-2 pt-2">
                          <input
                            required
                            value={newCommentText[post.id] || ''}
                            onChange={(e) => handleCommentTextChange(post.id, e.target.value)}
                            placeholder="Add to the conversation..."
                            className="flex-1 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-[10px] uppercase font-bold tracking-widest rounded-xl transition-all"
                          >
                            Reply
                          </button>
                        </form>
                      </div>
                    )}

                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
      <Footer />
    </div>
  );
}
