import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Register from "./components/Middle/Main/Register/Register";
import User from "./components/Middle/Main/User/User";
import Post from "./components/Middle/Main/Post/Post";

function App({users, postsData}) {

    const [user, setUser] = useState(null)
    const [allUsers, setUsers] = useState(users)
    const [page, setPage] = useState('index')
    const [posts, setPosts] = useState(postsData)
    const [selectedPostId, setSelectedPostId] = useState(null)

    const openPost = useCallback((postId) => {
        setSelectedPostId(postId)
        setPage('post')
    }, [])

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId, comments: []}]
        })
    }, [])

    const addComment = (postId, text) => {
        if (!user) return

        setPosts((currentPosts) => currentPosts.map((post) => {
            if (post.id !== postId) return post

            const comments = post.comments ?? []
            const maxId = Math.max(0, ...comments.map((comment) => comment.id)) + 1
            return {
                ...post,
                comments: [...comments, {id: maxId, text, author: user.login}]
            }
        }))
    }

    const createUser = useCallback((user) => {
        setUsers((currentUsers) => {
            const maxId = Math.max(0, ...currentUsers.map((user) => user.id)) + 1
            return [...currentUsers, {...user, id: maxId}]
        })
    }, [])

    const getPage = (page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} onOpenPost={openPost}/>)
            case 'post': {
                const post = posts.find((post) => post.id === selectedPostId)
                return post
                    ? <Post key={post.id} post={post} user={user} addComment={addComment}/>
                    : <div>Post not found</div>
            }
            case 'enter':
                return (<Enter users={allUsers} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={allUsers} createUser={createUser} setPage={setPage}/>)
            case 'users':
                return (<User users={allUsers}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            default:
                return (<Index posts={posts} onOpenPost={openPost}/>)
        }
    }

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                onOpenPost={openPost}
                page={getPage(page)}
            />
            <Footer numOfPosts={posts.length} numOfUsers={allUsers.length}/>
        </div>
    );
}

export default App;
