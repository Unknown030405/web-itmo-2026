import React from 'react';

const Section = ({post, onOpenPost}) => {
    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                {post.text}
            </div>
            <div className="footer">
                <a href={`#post-${post.id}`} onClick={(event) => {
                    event.preventDefault()
                    onOpenPost(post.id)
                }}>View all</a>
            </div>
        </section>
    );
};

export default Section;
