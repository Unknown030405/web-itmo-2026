import React from 'react';

const Footer = ({numOfPosts, numOfUsers}) => {
    return (
        <footer>
            <>Number of posts: {numOfPosts} | </>
            <>Number of Users: {numOfUsers} | </>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
        </footer>
    );
};

export default Footer;
