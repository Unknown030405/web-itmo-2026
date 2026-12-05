import React from 'react';
import voteup from "../../../../assets/img/voteup.png";
import votedown from "../../../../assets/img/votedown.png";
import paperclip from "../../../../assets/img/paperclip-16x16.png";
import comments from "../../../../assets/img/comments_16x16.png";

const PostArticle = ({post, onOpen}) => {
    const openPost = (event) => {
        event.preventDefault()
        onOpen(post.id)
    }

    return (
        <article>
                <div className="title">
                    {onOpen
                        ? <a href={`#post-${post.id}`} onClick={openPost}>{post.title}</a>
                        : post.title}
                </div>
                <div className="information">{post.id}</div>
                <div className="body">{post.text}</div>
                <ul className="attachment">
                    <li>
                        <img src={paperclip} title="Attachment" alt="Attachment"/>
                        Announcement of <a href="#">Codeforces Round #510 (Div. 1)</a>
                    </li>
                    <li>
                        <img src={paperclip} title="Attachment" alt="Attachment"/>
                        Announcement of <a href="#">Codeforces Round #510 (Div. 2)</a>
                    </li>
                </ul>
                <div className="footer">
                    <div className="left">
                        <img src={voteup} title="Vote Up" alt="Vote Up"/>
                        <span className="positive-score">+173</span>
                        <img src={votedown} title="Vote Down" alt="Vote Down"/>
                    </div>
                    <div className="right">
                        {post.comments?.length ?? 0}
                        <a href={onOpen ? `#post-${post.id}` : '#comments'}
                           onClick={onOpen ? openPost : undefined}>
                            <img src={comments} title="Comments" alt="Comments"/>
                        </a>
                    </div>
                </div>
            </article>
    );
};

export default PostArticle;
