import React, {useState} from 'react';
import PostArticle from '../PostArticle/PostArticle';

const Post = ({post, user, addComment}) => {
    const [text, setText] = useState('')
    const [error, setError] = useState(null)
    const comments = post.comments ?? []

    const handleSubmit = (event) => {
        event.preventDefault()
        const commentText = text.trim()
        if (!commentText) {
            setError('Comment cannot be empty')
            return
        }

        addComment(post.id, commentText)
        setText('')
        setError(null)
    }

    return (
        <div>
            <PostArticle post={post}/>
            <section className="comments" id="comments">
                <h2>Comments ({comments.length})</h2>
                {comments.length === 0 && <p>No comments yet.</p>}
                {comments.map((comment) => (
                    <div className="comment" key={comment.id}>
                        <div className="comment-author">{comment.author}</div>
                        <div className="comment-text">{comment.text}</div>
                    </div>
                ))}
            </section>
            {user
                ? <div className="form comment-form">
                    <div className="header">Write Comment</div>
                    <form onSubmit={handleSubmit}>
                        <div className="field">
                            <div className="name">
                                <label htmlFor="comment-text">Comment</label>
                            </div>
                            <div className="value">
                                <textarea id="comment-text" value={text} onChange={(event) => {
                                    setText(event.target.value)
                                    setError(null)
                                }}/>
                            </div>
                        </div>
                        {error && <div className="error" role="alert">{error}</div>}
                        <div className="button-field">
                            <input type="submit" value="Send"/>
                        </div>
                    </form>
                </div>
                : <p>Log in to leave a comment.</p>}
        </div>
    );
};

export default Post;
