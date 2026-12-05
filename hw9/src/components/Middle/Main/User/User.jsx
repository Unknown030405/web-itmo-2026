import React from 'react';

const User = ({users}) => {
    return (
        <div className="datatable">
            <div className="caption">Users</div>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>login</th>
                        <th>name</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.login}</td>
                            <td>{user.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default User;
