import React, { useState, useMemo } from 'react';
import { ForumPost, User } from '../types';
import { UserIcon, CommentIcon } from './icons/Icons';

// PostCard component
interface PostCardProps {
    post: ForumPost;
    currentUserId: string;
    onAddReply: (postId: number, content: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, currentUserId, onAddReply }) => {
    const [showReplies, setShowReplies] = useState(false);
    const [newReplyContent, setNewReplyContent] = useState('');

    const handleReplySubmit = () => {
        if (newReplyContent.trim()) {
            onAddReply(post.id, newReplyContent);
            setNewReplyContent('');
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            {/* Post Author and Content */}
            <div className="flex items-center mb-4">
                <div className="w-10 h-10 flex-shrink-0 bg-slate-200 rounded-full flex items-center justify-center mr-3">
                    <UserIcon className="w-6 h-6 text-slate-600"/>
                </div>
                <div>
                    <p className="font-semibold text-slate-800">{post.author}</p>
                    <p className="text-xs text-slate-500">{post.timestamp}</p>
                </div>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">{post.title}</h3>
            <p className="text-slate-600 mb-4 whitespace-pre-wrap">{post.content}</p>
            
            {/* Replies Toggle */}
            <div className="border-t pt-4">
                <button 
                    onClick={() => setShowReplies(!showReplies)}
                    className="flex items-center text-slate-500 text-sm gap-2 hover:text-sky-600 transition"
                >
                    <CommentIcon />
                    <span>{post.replies.length} {post.replies.length === 1 ? 'Reply' : 'Replies'} - {showReplies ? 'Hide' : 'View'}</span>
                </button>
            </div>

            {/* Replies Section */}
            {showReplies && (
                <div className="mt-4 space-y-4 pl-6 border-l-2 border-slate-200">
                    {/* List of replies */}
                    {post.replies.map(reply => (
                        <div key={reply.id} className="flex items-start gap-3">
                            <div className="w-8 h-8 flex-shrink-0 bg-slate-100 rounded-full flex items-center justify-center">
                                <UserIcon className="w-5 h-5 text-slate-500"/>
                            </div>
                            <div>
                                <p className="font-semibold text-sm text-slate-800">{reply.author}</p>
                                <p className="text-xs text-slate-400 mb-1">{reply.timestamp}</p>
                                <p className="text-slate-700 text-sm">{reply.content}</p>
                            </div>
                        </div>
                    ))}
                    {post.replies.length === 0 && <p className="text-slate-500 text-sm">No replies yet. Be the first to respond!</p>}
                    
                    {/* Add a reply form */}
                    <div className="flex items-start gap-3 pt-4 border-t">
                         <div className="w-8 h-8 flex-shrink-0 bg-slate-200 rounded-full flex items-center justify-center">
                            <UserIcon className="w-5 h-5 text-slate-500"/>
                        </div>
                        <div className="flex-grow">
                             <textarea
                                value={newReplyContent}
                                onChange={(e) => setNewReplyContent(e.target.value)}
                                placeholder={`Replying as ${currentUserId}...`}
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition text-sm"
                                rows={2}
                            ></textarea>
                            <button 
                                onClick={handleReplySubmit}
                                className="mt-2 bg-sky-600 text-white font-bold py-1 px-4 rounded-lg hover:bg-sky-700 transition-colors text-sm"
                            >
                                Reply
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Main Forum component
interface ForumProps {
    posts: ForumPost[];
    currentUser: User;
    onAddPost: (title: string, content: string) => void;
    onAddReply: (postId: number, content: string) => void;
}

type SortOption = 'newest' | 'oldest' | 'title';

const Forum: React.FC<ForumProps> = ({ posts, currentUser, onAddPost, onAddReply }) => {
    const [newPostTitle, setNewPostTitle] = useState('');
    const [newPostContent, setNewPostContent] = useState('');
    const [sortOption, setSortOption] = useState<SortOption>('newest');

    const handlePostSubmit = () => {
        if (newPostTitle.trim() && newPostContent.trim()) {
            onAddPost(newPostTitle, newPostContent);
            setNewPostTitle('');
            setNewPostContent('');
        }
    };

    const sortedPosts = useMemo(() => {
        const sorted = [...posts]; // Create a shallow copy to avoid mutating the prop
        switch (sortOption) {
            case 'oldest':
                return sorted.sort((a, b) => a.id - b.id);
            case 'title':
                return sorted.sort((a, b) => a.title.localeCompare(b.title));
            case 'newest':
            default:
                return sorted.sort((a, b) => b.id - a.id);
        }
    }, [posts, sortOption]);

    const sortOptions: { id: SortOption; label: string }[] = [
        { id: 'newest', label: 'Newest' },
        { id: 'oldest', label: 'Oldest' },
        { id: 'title', label: 'Title' },
    ];

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="font-bold text-lg mb-2 text-slate-800">Create a new post</h3>
                 <input
                    type="text"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="Enter a title for your post..."
                    className="w-full p-3 mb-3 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition"
                />
                <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder={`Share what's on your mind, ${currentUser.id}... (Remember to be respectful)`}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition"
                    rows={3}
                ></textarea>
                <button 
                    onClick={handlePostSubmit}
                    className="mt-3 bg-sky-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-700 transition-colors"
                >
                    Post Anonymously
                </button>
            </div>

            <div className="flex items-center justify-end gap-2 mb-4">
                <span className="text-sm font-medium text-slate-600">Sort by:</span>
                <div className="flex items-center bg-slate-100 rounded-full p-1">
                    {sortOptions.map(option => (
                        <button
                            key={option.id}
                            onClick={() => setSortOption(option.id)}
                            className={`px-3 py-1 rounded-full font-semibold text-sm transition-colors ${
                                sortOption === option.id
                                ? 'bg-white text-sky-700 shadow-sm'
                                : 'bg-transparent text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                {sortedPosts.map(post => (
                    <PostCard key={post.id} post={post} currentUserId={currentUser.id} onAddReply={onAddReply} />
                ))}
            </div>
        </div>
    );
};

export default Forum;
