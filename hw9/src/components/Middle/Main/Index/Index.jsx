import React from 'react';
import PostArticle from '../PostArticle/PostArticle';

const Index = ({posts, onOpenPost}) => {
    const sortedPosts = [...posts].sort((a, b) => b.id - a.id);

    return (
        <div>
            {sortedPosts.map((post) => (
                <PostArticle key={post.id} post={post} onOpen={onOpenPost}/>
            ))}
        </div>
    );
};

export default Index;
